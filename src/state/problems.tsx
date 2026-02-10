import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Problem } from "../types";
import { initialProblems } from "../mock/problems";

type Store = {
  problems: Problem[];
  addProblem: (p: Omit<Problem, "id" | "createdAt">) => void;
};

const Ctx = createContext<Store | null>(null);
const LS = "ca_problems";

function load(): Problem[] {
  const raw = localStorage.getItem(LS);
  if (!raw) return initialProblems;
  try { return JSON.parse(raw) as Problem[]; } catch { return initialProblems; }
}

export function ProblemsProvider({ children }: { children: React.ReactNode }) {
  const [problems, setProblems] = useState<Problem[]>(() => load());

  useEffect(() => { localStorage.setItem(LS, JSON.stringify(problems)); }, [problems]);

  const api = useMemo<Store>(() => ({
    problems,
    addProblem(p) {
      const id = "p" + String(Math.floor(Math.random() * 9000) + 1000);
      const createdAt = new Date().toISOString();
      setProblems(prev => [{ id, createdAt, ...p }, ...prev]);
    }
  }), [problems]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProblems() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProblems must be used within ProblemsProvider");
  return ctx;
}
