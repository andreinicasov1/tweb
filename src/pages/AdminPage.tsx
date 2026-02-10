import { useState } from "react";
import type { Difficulty } from "../types";
import { useProblems } from "../state/problems";

type Form = {
  title: string;
  difficulty: Difficulty;
  tags: string;
  statement: string;
};
type Errors = Partial<Record<keyof Form, string>>;

function validate(v: Form): Errors {
  const e: Errors = {};
  if (!v.title.trim()) e.title = "Title required.";
  if (!v.tags.trim()) e.tags = "At least 1 tag.";
  if (!v.statement.trim()) e.statement = "Statement required.";
  return e;
}

export default function AdminPage() {
  const { addProblem } = useProblems();
  const [form, setForm] = useState<Form>({ title: "", difficulty: "easy", tags: "", statement: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate(form);
    setErrors(e2);
    setSaved(false);
    if (Object.keys(e2).length) return;

    addProblem({
      title: form.title.trim(),
      difficulty: form.difficulty,
      tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
      statement: form.statement.trim()
    });

    setForm({ title: "", difficulty: "easy", tags: "", statement: "" });
    setSaved(true);
  }

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>Admin</h1>
          <div className="muted">Add problems </div>
        </div>
      </div>

      <div className="card">
        <form className="form" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span className="label">Title</span>
            <input value={form.title} onChange={(e)=>setForm(p=>({ ...p, title: e.target.value }))}/>
            {errors.title && <span className="err">{errors.title}</span>}
          </label>

          <div className="row">
            <label className="field" style={{ flex: 1 }}>
              <span className="label">Difficulty</span>
              <select value={form.difficulty} onChange={(e)=>setForm(p=>({ ...p, difficulty: e.target.value as Difficulty }))}>
                <option value="easy">easy</option>
                <option value="medium">medium</option>
                <option value="hard">hard</option>
              </select>
            </label>

            <label className="field" style={{ flex: 2 }}>
              <span className="label">Tags (comma separated)</span>
              <input value={form.tags} onChange={(e)=>setForm(p=>({ ...p, tags: e.target.value }))} placeholder="dp, graphs, strings"/>
              {errors.tags && <span className="err">{errors.tags}</span>}
            </label>
          </div>

          <label className="field">
            <span className="label">Statement</span>
            <textarea value={form.statement} onChange={(e)=>setForm(p=>({ ...p, statement: e.target.value }))}/>
            {errors.statement && <span className="err">{errors.statement}</span>}
          </label>

          <button className="btn primary" type="submit">Save problem</button>
          {saved && <div className="callout">Saved ✅ </div>}
        </form>
      </div>
    </div>
  );
}
