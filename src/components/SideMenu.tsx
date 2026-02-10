import { NavLink } from "react-router-dom";
import { useRole } from "../state/role";

export default function SideMenu() {
  const { role } = useRole();

  return (
    <aside className="sidemenu">
      <nav className="nav">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "navItem active" : "navItem"}>Dashboard</NavLink>
        <NavLink to="/problems" className={({isActive}) => isActive ? "navItem active" : "navItem"}>Problems</NavLink>
        {role === "admin" && (
          <NavLink to="/admin" className={({isActive}) => isActive ? "navItem active" : "navItem"}>Admin</NavLink>
        )}
      </nav>

      <div className="panel">
        <div className="panelTitle">Demo</div>
        <div className="panelBody">
          Apasă <strong>Toggle</strong> în header ca să schimbi rolul <strong>user/admin</strong>.
          Pagina <strong>Admin</strong> apare doar la admin.
        </div>
      </div>
    </aside>
  );
}
