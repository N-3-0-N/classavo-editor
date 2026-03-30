"use client";

import React, { useCallback } from "react";
import { PlateElement, type PlateElementProps } from "platejs/react";
import { useEditorRef, useReadOnly } from "platejs/react";
import { nanoid } from "nanoid";
import type { MCQNode, MCQOption } from "@/types";
import { cn } from "@/lib/utils";

function QuestionReaderView({ mcq }: { mcq: MCQNode }) {
  const [selected, setSelected] = React.useState<string | null>(null);

  const hasAnswered = selected !== null;
  const isCorrect = selected === mcq.correctOptionId;

  return (
    <div className="my-6 rounded-xl border-2 border-blue-200 bg-blue-50 p-6 shadow-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-500">
        📝 Question
      </div>
      <p className="mb-4 text-base font-medium text-gray-900">
        {mcq.questionText || (
          <span className="italic text-gray-400">No question text</span>
        )}
      </p>
      <div className="space-y-2">
        {mcq.options.map((opt, idx) => {
          const isSelected = selected === opt.id;
          const isThisCorrect = opt.id === mcq.correctOptionId;

          return (
            <button
              key={opt.id}
              onClick={() => !hasAnswered && setSelected(opt.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all",
                !hasAnswered &&
                  "border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer",
                hasAnswered && isThisCorrect &&
                  "border-green-400 bg-green-50 text-green-800",
                hasAnswered && isSelected && !isThisCorrect &&
                  "border-red-400 bg-red-50 text-red-800",
                hasAnswered && !isSelected && !isThisCorrect &&
                  "border-gray-100 bg-white opacity-50 cursor-default"
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                  isSelected
                    ? "border-blue-500 bg-blue-500 text-white"
                    : "border-gray-300 text-gray-500"
                )}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">
                {opt.text || (
                  <span className="italic text-gray-400">Empty option</span>
                )}
              </span>
              {hasAnswered && isThisCorrect && (
                <span className="ml-auto font-semibold text-green-600">✓</span>
              )}
              {hasAnswered && isSelected && !isThisCorrect && (
                <span className="ml-auto font-semibold text-red-500">✗</span>
              )}
            </button>
          );
        })}
      </div>
      {hasAnswered && (
        <p className={cn("mt-3 text-sm font-semibold", isCorrect ? "text-green-600" : "text-red-500")}>
          {isCorrect ? "🎉 Correct!" : "❌ Incorrect — review the material above."}
        </p>
      )}
    </div>
  );
}

function QuestionEditorView({ mcq, element }: { mcq: MCQNode; element: any }) {
  const editor = useEditorRef();

  const updateNode = useCallback(
    (updates: Partial<MCQNode>) => {
      const path = editor.api.findPath(element);
      editor.tf.setNodes(updates as any, { at: path });
    },
    [editor, element]
  );

  const deleteNode = useCallback(() => {
    const path = editor.api.findPath(element);
    editor.tf.removeNodes({ at: path });
  }, [editor, element]);

  const addOption = () => {
    if (mcq.options.length >= 4) return;
    updateNode({ options: [...mcq.options, { id: nanoid(), text: "" }] });
  };

  const removeOption = (optionId: string) => {
    if (mcq.options.length <= 2) return;
    updateNode({
      options: mcq.options.filter((o) => o.id !== optionId),
      correctOptionId:
        mcq.correctOptionId === optionId ? null : mcq.correctOptionId,
    });
  };

  const updateOption = (optionId: string, text: string) => {
    updateNode({
      options: mcq.options.map((o) =>
        o.id === optionId ? { ...o, text } : o
      ),
    });
  };

  return (
    <div className="my-4 rounded-xl border-2 border-dashed border-blue-400 bg-blue-50/60 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          <span className="rounded bg-blue-600 px-1.5 py-0.5 text-white">MCQ</span>
          Question Block
        </span>
        <button
          onClick={deleteNode}
          className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
          title="Delete this question"
        >
          ✕
        </button>
      </div>

      <input
        value={mcq.questionText}
        onChange={(e) => updateNode({ questionText: e.target.value })}
        placeholder="Type your question here…"
        className="mb-4 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-900 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      />

      <div className="space-y-2">
        {mcq.options.map((opt: MCQOption, idx: number) => (
          <div key={opt.id} className="flex items-center gap-2">
            <input
              type="radio"
              name={`correct-${mcq.id}`}
              checked={mcq.correctOptionId === opt.id}
              onChange={() => updateNode({ correctOptionId: opt.id })}
              className="h-4 w-4 accent-green-500"
              title="Mark as correct answer"
            />
            <span className="text-xs font-bold text-gray-400">
              {String.fromCharCode(65 + idx)}
            </span>
            <input
              value={opt.text}
              onChange={(e) => updateOption(opt.id, e.target.value)}
              placeholder={`Option ${String.fromCharCode(65 + idx)}`}
              className="flex-1 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-200"
            />
            {mcq.options.length > 2 && (
              <button
                onClick={() => removeOption(opt.id)}
                className="text-gray-300 hover:text-red-400"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        {mcq.options.length < 4 && (
          <button onClick={addOption} className="text-xs text-blue-500 hover:underline">
            + Add option
          </button>
        )}
        <span className={cn("ml-auto text-xs", mcq.correctOptionId ? "text-green-600" : "text-amber-500")}>
          {mcq.correctOptionId ? "✓ Correct answer set" : "⚠ Select correct answer via radio"}
        </span>
      </div>
    </div>
  );
}

export function QuestionElement({ children, element, ...props }: PlateElementProps) {
  const readOnly = useReadOnly();
  const mcq = element as unknown as MCQNode;

  return (
    <PlateElement element={element} {...props}>
      <div contentEditable={false}>
        {readOnly ? (
          <QuestionReaderView mcq={mcq} />
        ) : (
          <QuestionEditorView mcq={mcq} element={element} />
        )}
      </div>
      {children}
    </PlateElement>
  );
}