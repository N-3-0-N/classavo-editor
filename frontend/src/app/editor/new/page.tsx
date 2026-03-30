"use client";

import React, { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { chaptersApi } from "@/lib/api";
import { ChapterEditor } from "@/components/editor/ChapterEditor";
import type { PlateContent } from "@/types";

const DEFAULT_CONTENT: PlateContent = [
  { type: "h1", children: [{ text: "" }] },
  { type: "p",  children: [{ text: "" }] },
];

type SaveStatus = "idle" | "saving" | "saved" | "error";

export default function NewChapterPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [isSaving, setIsSaving] = useState(false);

  const contentRef = useRef<PlateContent>(DEFAULT_CONTENT);

  const handleContentChange = useCallback((value: PlateContent) => {
    contentRef.current = value;
  }, []);

  const handleSave = async () => {
    if (!title.trim()) {
      alert("Please enter a chapter title before saving.");
      return;
    }
    try {
      setIsSaving(true);
      setSaveStatus("saving");
      const created = await chaptersApi.create({
        title: title.trim(),
        content: contentRef.current,
      });
      setSaveStatus("saved");
      router.push(`/editor/${created.id}`);
    } catch {
      setSaveStatus("error");
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">New Chapter</h1>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          {isSaving ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Saving…
            </>
          ) : (
            "Save Chapter"
          )}
        </button>
      </div>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Chapter title…"
        className="mb-4 w-full rounded-xl border border-gray-200 bg-white px-5 py-3 text-xl font-semibold text-gray-900 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      />

      <ChapterEditor
        initialValue={DEFAULT_CONTENT}
        onChange={handleContentChange}
        saveStatus={saveStatus}
      />

      <p className="mt-3 text-xs text-gray-400">
        Use the toolbar to format content and insert interactive question blocks.
      </p>
    </div>
  );
} 