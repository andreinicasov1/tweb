import { useMemo } from "react";
import { useProblems } from "../state/problems";

export default function DashboardPage() {
  const { problems } = useProblems();

  const stats = useMemo(() => {
    const total = problems.length;
    const byDiff = problems.reduce((acc, p) => {
      acc[p.difficulty] = (acc[p.difficulty] ?? 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return { total, byDiff };
  }, [problems]);

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Dashboard</h1>
          <div className="muted">Overview din mock problems</div>
        </div>
      </div>

      <div className="grid3">
        <div className="card"><div className="muted small">Total problems</div><div className="kpi">{stats.total}</div></div>
        <div className="card"><div className="muted small">Easy</div><div className="kpi">{stats.byDiff.easy ?? 0}</div></div>
        <div className="card"><div className="muted small">Hard</div><div className="kpi">{stats.byDiff.hard ?? 0}</div></div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Extindere</h2>
        <p className="muted">
          ...
        </p>
      </div>
    </div>
  );
}
