
export interface TextNode {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
}

export interface MCQOption {
  id: string;
  text: string;
}

export interface MCQNode {
  type: "mcq";
  id: string;
  questionText: string;
  options: MCQOption[];
  correctOptionId: string | null;
  children: [{ text: "" }]; 
}

export type PlateContent = any[]; 


export interface ChapterListItem {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface Chapter extends ChapterListItem {
  content: PlateContent;
}

export interface CreateChapterPayload {
  title: string;
  content: PlateContent;
}