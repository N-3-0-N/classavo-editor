"use client";

import React from "react";
import { useEditorState } from "platejs/react";
import { H1Plugin, H2Plugin, H3Plugin, BlockquotePlugin, BoldPlugin, ItalicPlugin, UnderlinePlugin } from "@platejs/basic-nodes/react";
import { Editor, Transforms, Element } from "slate";
import { nanoid } from "nanoid";
import { cn } from "@/lib/utils";
import type { MCQNode } from "@/types";

type SaveStatus = "idle" | "saving" | "saved" | "error";

function ToolbarBtn({
  label,
  onClick,
  active,
  children,
  className,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={cn(
        "flex h-8 min-w-[2rem] select-none items-center justify-center rounded px-2 text-sm font-medium transition-colors",
        active
          ? "bg-blue-100 text-blue-700"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
        className
      )}
    >
      {children}
    </button>
  );
}

function Sep() {
  return <div className="mx-1 h-5 w-px shrink-0 bg-gray-200" />;
}

export function EditorToolbar({ saveStatus }: { saveStatus: SaveStatus }) {
  const editor = useEditorState();

  const isMarkActive = (mark: string): boolean => {
    const marks = Editor.marks(editor as any) as Record<string, boolean> | null;
    return !!marks?.[mark];
  };

  const toggleMark = (mark: string) => {
    if (isMarkActive(mark)) {
      Editor.removeMark(editor as any, mark);
    } else {
      Editor.addMark(editor as any, mark, true);
    }
  };

  const isBlockActive = (type: string): boolean => {
    const [match] = Editor.nodes(editor as any, {
      match: (n) =>
        !Editor.isEditor(n) &&
        Element.isElement(n) &&
        (n as any).type === type,
      mode: "highest",
    });
    return !!match;
  };

  const toggleBlock = (type: string) => {
    const isActive = isBlockActive(type);
    Transforms.setNodes(
      editor as any,
      { type: isActive ? "p" : type } as any,
      { match: (n) => !Editor.isEditor(n) && Element.isElement(n) }
    );
  };

  const insertQuestion = () => {
    const question: MCQNode = {
      type: "mcq",
      id: nanoid(),
      questionText: "",
      options: [
        { id: nanoid(), text: "" },
        { id: nanoid(), text: "" },
        { id: nanoid(), text: "" },
      ],
      correctOptionId: null,
      children: [{ text: "" }],
    };

    Transforms.insertNodes(editor as any, question as any);
    Transforms.insertNodes(editor as any, {
      type: "p",
      children: [{ text: "" }],
    } as any);
  };

  const statusMap = {
    idle:   { label: "",               color: "" },
    saving: { label: "Saving…",        color: "text-gray-400" },
    saved:  { label: "✓ Saved",        color: "text-green-600" },
    error:  { label: "⚠ Save failed",  color: "text-red-500" },
  } as const;

  const { label, color } = statusMap[saveStatus];

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-gray-200 bg-gray-50 px-3 py-2">

      <ToolbarBtn
        label="Heading 1"
        active={isBlockActive(H1Plugin.key)}
        onClick={() => toggleBlock(H1Plugin.key)}
      >
        <strong>H1</strong>
      </ToolbarBtn>
      <ToolbarBtn
        label="Heading 2"
        active={isBlockActive(H2Plugin.key)}
        onClick={() => toggleBlock(H2Plugin.key)}
      >
        <strong>H2</strong>
      </ToolbarBtn>
      <ToolbarBtn
        label="Heading 3"
        active={isBlockActive(H3Plugin.key)}
        onClick={() => toggleBlock(H3Plugin.key)}
      >
        <strong>H3</strong>
      </ToolbarBtn>
      <ToolbarBtn
        label="Blockquote"
        active={isBlockActive(BlockquotePlugin.key)}
        onClick={() => toggleBlock(BlockquotePlugin.key)}
      >
        ❝
      </ToolbarBtn>

      <Sep />

      <ToolbarBtn
        label="Bold (Ctrl+B)"
        active={isMarkActive(BoldPlugin.key)}
        onClick={() => toggleMark(BoldPlugin.key)}
      >
        <strong>B</strong>
      </ToolbarBtn>
      <ToolbarBtn
        label="Italic (Ctrl+I)"
        active={isMarkActive(ItalicPlugin.key)}
        onClick={() => toggleMark(ItalicPlugin.key)}
      >
        <em>I</em>
      </ToolbarBtn>
      <ToolbarBtn
        label="Underline (Ctrl+U)"
        active={isMarkActive(UnderlinePlugin.key)}
        onClick={() => toggleMark(UnderlinePlugin.key)}
      >
        <u>U</u>
      </ToolbarBtn>

      <Sep />

      <button
        type="button"
        onMouseDown={(e) => {
          e.preventDefault();
          insertQuestion();
        }}
        className="flex select-none items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
      >
        ＋ Insert Question
      </button>

      {label && (
        <span className={cn("ml-auto text-xs font-medium", color)}>
          {label}
        </span>
      )}
    </div>
  );
}