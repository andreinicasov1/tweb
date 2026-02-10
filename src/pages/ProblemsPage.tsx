import { useMemo, useState } from "react";
import { useProblems } from "../state/problems";
import type { Difficulty, Problem } from "../types";

export default function ProblemsPage() {
  const { problems } = useProblems();
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState<Difficulty | "all">("all");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return problems.filter(p => {
      const okDiff = diff === "all" || p.difficulty === diff;
      const okQ = !s || (p.title + " " + p.tags.join(" ") + " " + p.statement).toLowerCase().includes(s);
      return okDiff && okQ;
    });
  }, [problems, q, diff]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Problems</h1>
          <div className="muted">Search + filter (mock)</div>
        </div>
        <div className="row">
          <select value={diff} onChange={(e)=>setDiff(e.target.value as any)}>
            <option value="all">all</option>
            <option value="easy">easy</option>
            <option value="medium">medium</option>
            <option value="hard">hard</option>
          </select>
          <input className="input" placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} />
        </div>
      </div>

      <div className="card">
        <div className="list">
          {filtered.map(p => <Row key={p.id} p={p} />)}
          {!filtered.length && <div className="muted">No results.</div>}
        </div>
      </div>
    </div>
  );
}

function Row({ p }: { p: Problem }) {
  return (
    <div className="miniRow">
      <div>
        <strong>{p.title}</strong>
        <div className="muted small">{p.id} • {p.tags.join(", ")}</div>
        <div className="muted small">{p.statement}</div>
      </div>
      <span className={"status " + p.difficulty}>{p.difficulty}</span>
    </div>
  );
}
