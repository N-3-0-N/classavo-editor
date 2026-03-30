"use client";

import React, { useCallback } from "react";
import {
  Plate,
  PlateElement,
  ParagraphPlugin,
  usePlateEditor,
  type PlateElementProps,
} from "platejs/react";
import {
  BoldPlugin,
  ItalicPlugin,
  UnderlinePlugin,
  BlockquotePlugin,
  H1Plugin,
  H2Plugin,
  H3Plugin,
} from "@platejs/basic-nodes/react";
import { Editor, EditorContainer } from "@/components/ui/editor";
import { EditorToolbar } from "./EditorToolbar";
import { MCQPlugin } from "./plugins/mcq-plugin";
import { debounce } from "@/lib/utils";
import type { PlateContent } from "@/types";

type SaveStatus = "idle" | "saving" | "saved" | "error";

function H1Element(props: PlateElementProps) {
  return (
    <PlateElement as="h1" className="mb-4 mt-2 text-3xl font-bold text-gray-900" {...props} />
  );
}
function H2Element(props: PlateElementProps) {
  return (
    <PlateElement as="h2" className="mb-3 mt-5 text-2xl font-semibold text-gray-900" {...props} />
  );
}
function H3Element(props: PlateElementProps) {
  return (
    <PlateElement as="h3" className="mb-3 mt-4 text-xl font-semibold text-gray-800" {...props} />
  );
}
function BlockquoteElement(props: PlateElementProps) {
  return (
    <PlateElement
      as="blockquote"
      className="my-4 border-l-4 border-blue-300 pl-4 italic text-gray-600"
      {...props}
    />
  );
}
function ParagraphElement(props: PlateElementProps) {
  return (
    <PlateElement as="p" className="mb-3 leading-relaxed text-gray-700" {...props} />
  );
}

const DEFAULT_VALUE: PlateContent = [
  { type: "h1", children: [{ text: "" }] },
  { type: "p",  children: [{ text: "" }] },
];

interface ChapterEditorProps {
  initialValue?: PlateContent;
  onChange: (value: PlateContent) => void;
  saveStatus: SaveStatus;
}

export const ChapterEditor = React.memo(function ChapterEditor({
  initialValue,
  onChange,
  saveStatus,
}: ChapterEditorProps) {
  const editor = usePlateEditor({
    plugins: [
      BoldPlugin,
      ItalicPlugin,
      UnderlinePlugin,
      H1Plugin.withComponent(H1Element),
      H2Plugin.withComponent(H2Element),
      H3Plugin.withComponent(H3Element),
      BlockquotePlugin.withComponent(BlockquoteElement),
      ParagraphPlugin.withComponent(ParagraphElement),  // ← correct way
      MCQPlugin,
    ],
    value: initialValue ?? DEFAULT_VALUE,
  })

  const debouncedOnChange = useCallback(
    debounce((value: PlateContent) => onChange(value), 1500),
    []
  );

  return (
    <Plate editor={editor} onChange={({ value }) => debouncedOnChange(value)}>
      <EditorContainer className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <EditorToolbar saveStatus={saveStatus} />
        <Editor
          className="min-h-[520px] px-8 py-6 text-base"
          placeholder="Start writing your chapter content…"
        />
      </EditorContainer>
    </Plate>
  );
})