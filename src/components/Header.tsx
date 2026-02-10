import { Link } from "react-router-dom";
import { useRole } from "../state/role";

export default function Header() {
  const { role, toggle } = useRole();

  return (
    <header className="topbar">
      <div className="topbarInner">
        <Link to="/dashboard" className="brand">
          <span className="mark">CA</span>
          <span className="brandText">CodeArena</span>
        </Link>

        <div className="spacer" />

        <div className="chip" title="Mock role toggle">
          <div className="chipTitle">Role</div>
          <div className="chipValue">{role}</div>
          <button className="btn ghost small" onClick={toggle}>SIUDA BL</button>
        </div>
      </div>
    </header>
  );
}
