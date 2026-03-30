import React from "react";
import Link from "next/link";
import type { ChapterListItem } from "@/types";

interface ChapterCardProps {
  chapter: ChapterListItem;
  onDelete: (id: string) => void;
}

export function ChapterCard({ chapter, onDelete }: ChapterCardProps) {
  const formatted = new Date(chapter.updated_at).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const handleDelete = () => {
    if (window.confirm(`Delete "${chapter.title || "Untitled Chapter"}"? This cannot be undone.`)) {
      onDelete(chapter.id);
    }
  };

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="mb-1 line-clamp-2 text-base font-semibold text-gray-900">
        {chapter.title || (
          <span className="italic text-gray-400">Untitled Chapter</span>
        )}
      </h3>
      <p className="mb-4 text-xs text-gray-400">Updated {formatted}</p>

      <div className="mt-auto flex items-center gap-2">
        <Link
          href={`/editor/${chapter.id}`}
          className="flex-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-center text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100"
        >
          ✏️ Edit
        </Link>
        <Link
          href={`/chapter/${chapter.id}`}
          className="flex-1 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-center text-sm font-medium text-green-700 transition-colors hover:bg-green-100"
        >
          📖 Read
        </Link>
        <button
          onClick={handleDelete}
          title="Delete chapter"
          className="rounded-lg border border-transparent p-1.5 text-gray-300 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-400"
        >
          🗑
        </button>
      </div>
    </div>
  );
}