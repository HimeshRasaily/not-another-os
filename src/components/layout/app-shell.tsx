import { Sidebar } from "./sidebar";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-[#0A0A0B] text-white">
      <Sidebar />

      <main className="flex-1 overflow-hidden">
        <div className="min-h-screen p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}