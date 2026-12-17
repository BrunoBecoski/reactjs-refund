import { Outlet } from "react-router";

import { Header } from "../components/header";

export function Layout() {
  return (
    <div className="max-w-7xl mx-auto">
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}
