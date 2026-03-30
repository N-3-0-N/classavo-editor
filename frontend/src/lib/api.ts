import axios from "axios";
import type { Chapter, ChapterListItem, CreateChapterPayload } from "@/types";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
});

export const chaptersApi = {
  list: (): Promise<ChapterListItem[]> =>
    http.get("/chapters/").then((r) => r.data),

  get: (id: string): Promise<Chapter> =>
    http.get(`/chapters/${id}/`).then((r) => r.data),

  create: (payload: CreateChapterPayload): Promise<Chapter> =>
    http.post("/chapters/", payload).then((r) => r.data),

  update: (id: string, payload: CreateChapterPayload): Promise<Chapter> =>
    http.put(`/chapters/${id}/`, payload).then((r) => r.data),

  delete: (id: string): Promise<void> =>
    http.delete(`/chapters/${id}/`).then(() => undefined),
};