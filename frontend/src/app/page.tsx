"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { chaptersApi } from "@/lib/api";
import { ChapterCard } from "@/components/chapter/ChapterCard";
import type { ChapterListItem } from "@/types";

export default function DashboardPage() {
  const [chapters, setChapters] = useState<ChapterListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChapters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await chaptersApi.list();
      setChapters(data);
    } catch {
      setError("Failed to load chapters. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChapters();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await chaptersApi.delete(id);
      setChapters((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert("Failed to delete chapter. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          <p className="text-sm">Loading chapters…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-4xl">⚠️</p>
        <p className="text-lg font-semibold text-red-600">{error}</p>
        <button
          onClick={fetchChapters}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (chapters.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <div className="text-6xl">📝</div>
        <div>
          <h2 className="mb-1 text-xl font-bold text-gray-900">No chapters yet</h2>
          <p className="text-sm text-gray-500">
            Create your first interactive chapter to get started.
          </p>
        </div>
        <Link
          href="/editor/new"
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white shadow hover:bg-blue-700"
        >
          + Create First Chapter
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Chapters</h1>
          <p className="text-sm text-gray-500">
            {chapters.length} chapter{chapters.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/editor/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + New Chapter
        </Link>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((chapter) => (
          <ChapterCard
            key={chapter.id}
            chapter={chapter}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}