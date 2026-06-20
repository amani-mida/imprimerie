"use client";

import { useCallback, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Menu } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
  action?: React.ReactNode;
}

export function AppShell({ children, title, action }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="app-shell-bg min-h-screen">
      <Sidebar open={menuOpen} onClose={closeMenu} />

      {menuOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity lg:hidden"
          onClick={closeMenu}
        />
      )}

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/80 px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Ouvrir le menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:shadow md:h-11 md:w-11 lg:hidden"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
              {title && (
                <div className="min-w-0">
                  <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    {title}
                  </h1>
                </div>
              )}
            </div>
            {action && (
              <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
                {action}
              </div>
            )}
          </div>
        </header>
        <div className="animate-fade-in-up p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
