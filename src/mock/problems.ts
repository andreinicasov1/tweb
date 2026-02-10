import type { Problem } from "../types";

const iso = (d: Date) => d.toISOString();
const now = new Date();

export const initialProblems: Problem[] = [
  { id: "p001", title: "Neon Two Sum", difficulty: "easy", tags: ["arrays","hashing"], statement: "Return indices of two numbers that add to target.", createdAt: iso(new Date(now.getTime() - 864e5 * 10)) },
  { id: "p002", title: "Binary Search Portal", difficulty: "easy", tags: ["binary-search"], statement: "Find x in sorted array or return -1.", createdAt: iso(new Date(now.getTime() - 864e5 * 8)) },
  { id: "p003", title: "Prefix Sum Prism", difficulty: "medium", tags: ["prefix-sum"], statement: "Answer range sum queries efficiently.", createdAt: iso(new Date(now.getTime() - 864e5 * 6)) },
  { id: "p004", title: "Graph Paths (DAG)", difficulty: "medium", tags: ["graphs","dp"], statement: "Count paths 1→N in DAG (mod).", createdAt: iso(new Date(now.getTime() - 864e5 * 4)) },
  { id: "p005", title: "String Window", difficulty: "hard", tags: ["strings","two-pointers"], statement: "Minimum window substring containing all chars.", createdAt: iso(new Date(now.getTime() - 864e5 * 2)) }
];
