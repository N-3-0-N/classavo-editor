"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Plate,
  PlateElement,
  usePlateEditor,
  ParagraphPlugin,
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
import { MCQPlugin } from "@/components/editor/plugins/mcq-plugin";
import { Editor, EditorContainer } from "@/components/ui/editor";
import { chaptersApi } from "@/lib/api";
import type { Chapter } from "@/types";

function H1Element(props: PlateElementProps) {
  return <PlateElement as="h1" className="mb-4 mt-2 text-3xl font-bold text-gray-900" {...props} />;
}
function H2Element(props: PlateElementProps) {
  return <PlateElement as="h2" className="mb-3 mt-5 text-2xl font-semibold text-gray-900" {...props} />;
}
function H3Element(props: PlateElementProps) {
  return <PlateElement as="h3" className="mb-3 mt-4 text-xl font-semibold text-gray-800" {...props} />;
}
function BlockquoteElement(props: PlateElementProps) {
  return <PlateElement as="blockquote" className="my-4 border-l-4 border-blue-300 pl-4 italic text-gray-600" {...props} />;
}
function ParagraphElement(props: PlateElementProps) {
  return <PlateElement as="p" className="mb-3 leading-relaxed text-gray-700" {...props} />;
}

function ChapterReader({ chapter }: { chapter: Chapter }) {
  const editor = usePlateEditor({
    plugins: [
      BoldPlugin,
      ItalicPlugin,
      UnderlinePlugin,
      H1Plugin.withComponent(H1Element),
      H2Plugin.withComponent(H2Element),
      H3Plugin.withComponent(H3Element),
      BlockquotePlugin.withComponent(BlockquoteElement),
      ParagraphPlugin.withComponent(ParagraphElement),
      MCQPlugin,
    ],
    value: chapter.content,
  });

  return (
    <Plate editor={editor}>
      <EditorContainer className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* readOnly on PlateContent → useReadOnly() returns true in QuestionElement */}
        <Editor readOnly className="min-h-[300px] cursor-default px-8 py-8 text-base" />
      </EditorContainer>
    </Plate>
  );
}

export default function StudentReaderPage() {
  const { id } = useParams<{ id: string }>();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    chaptersApi
      .get(id)
      .then(setChapter)
      .catch(() => setError("Could not load this chapter."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  if (error || !chapter) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <p className="text-4xl">😕</p>
        <p className="font-semibold text-red-500">{error ?? "Chapter not found."}</p>
        <Link href="/" className="text-sm text-blue-600 underline">← Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-gray-400 hover:text-gray-700">← Dashboard</Link>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          📖 Student View
        </span>
      </div>
      <h1 className="mb-6 text-3xl font-bold text-gray-900">{chapter.title}</h1>
      <ChapterReader chapter={chapter} />
      <p className="mt-4 text-center text-xs text-gray-400">
        Read through the material and answer the embedded questions above.
      </p>
    </div>
  );
}