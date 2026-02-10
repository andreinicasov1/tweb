export type Role = "admin" | "user";
export type Difficulty = "easy" | "medium" | "hard";

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  statement: string;
  createdAt: string;
}
