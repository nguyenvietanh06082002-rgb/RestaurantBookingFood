import { Outlet } from "react-router";
import { Header } from "../Header";
import { Footer } from "../Footer";

export function MainLayout({ user, onLogout }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      
    </div>
  );
}