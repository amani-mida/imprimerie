import { AppShell } from "./AppShell";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  action?: React.ReactNode;
}

export function AppLayout({ children, title, action }: AppLayoutProps) {
  return (
    <AppShell title={title} action={action}>
      {children}
    </AppShell>
  );
}
