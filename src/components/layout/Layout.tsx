
import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

interface LayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
}

export default function Layout({ children, showSidebar = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-950">
      {showSidebar && <Sidebar />}
      <div className={showSidebar ? "pl-64" : ""}>
        <Header />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
