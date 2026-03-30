"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { chaptersApi } from "@/lib/api";
import { ChapterEditor } from "@/components/editor/ChapterEditor";
import { debounce } from "@/lib/utils";
import type { Chapter, PlateContent } from "@/types";

type SaveStatus = "idle" | "saving" | "saved" | "error";

export default function EditChapterPage() {
  const { id } = useParams<{ id: string }>();

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [title, setTitle] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const latestContent = useRef<PlateContent>([]);
  const latestTitle = useRef("");

  useEffect(() => {
    const fetchChapter = async () => {
      try {
        const data = await chaptersApi.get(id);
        setChapter(data);
        setTitle(data.title);
        latestContent.current = data.content;
        latestTitle.current = data.title;
      } catch {
        setError("Failed to load chapter.");
      } finally {
        setLoading(false);
      }
    };
    fetchChapter();
  }, [id]);

  const persist = useCallback(
    async (titleVal: string, contentVal: PlateContent) => {
      if (!titleVal.trim()) return;
      try {
        setSaveStatus("saving");
        await chaptersApi.update(id, { title: titleVal.trim(), content: contentVal });
        setSaveStatus("saved");
        // Clear "saved" badge after 2 seconds
        setTimeout(() => setSaveStatus("idle"), 2000);
      } catch {
        setSaveStatus("error");
      }
    },
    [id]
  );

  const handleContentChange = useCallback(
    (value: PlateContent) => {
      latestContent.current = value;
      persist(latestTitle.current, value);
    },
    [persist]
  );

  const debouncedTitleSave = useCallback(
    debounce((val: string) => persist(val, latestContent.current), 1000),
    [persist]
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    latestTitle.current = val;
    debouncedTitleSave(val);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          <p className="text-sm">Loading chapter…</p>
        </div>
      </div>
    );
  }

  if (error || !chapter) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <p className="text-4xl">😕</p>
        <p className="font-semibold text-red-500">{error ?? "Chapter not found."}</p>
        <Link href="/" className="text-sm text-blue-600 underline">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link href="/" className="text-sm text-gray-400 hover:text-gray-700">
          ← Dashboard
        </Link>
        <div className="flex items-center gap-3">
          {saveStatus === "saving" && (
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
              Saving…
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="text-xs font-medium text-green-600">✓ Saved</span>
          )}
          {saveStatus === "error" && (
            <span className="text-xs font-medium text-red-500">⚠ Save failed</span>
          )}

          <Link
            href={`/chapter/${id}`}
            target="_blank"
            className="rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100"
          >
            👁 Preview as Student
          </Link>
        </div>
      </div>

      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Chapter title…"
        className="mb-4 w-full rounded-xl border border-gray-200 bg-white px-5 py-3 text-xl font-semibold text-gray-900 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      />

      <ChapterEditor
        key={chapter.id}                   
        initialValue={chapter.content}
        onChange={handleContentChange}
        saveStatus={saveStatus}
      />

      <p className="mt-3 text-xs text-gray-400">
        Changes auto-save as you type. Use toolbar to insert question blocks.
      </p>
    </div>
  );
}