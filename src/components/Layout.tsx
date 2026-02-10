import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideMenu from "./SideMenu";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="shell">
      <Header />
      <div className="body">
        <SideMenu />
        <main className="content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
