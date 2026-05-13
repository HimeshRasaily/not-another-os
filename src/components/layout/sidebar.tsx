export function Sidebar() {
  return (
    <aside className="hidden w-72 border-r border-white/10 bg-white/5 backdrop-blur-xl lg:flex">
      <div className="flex w-full flex-col p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
            Gaming Cafe OS
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
            NOT ANOTHER OS
          </h1>
        </div>

        <nav className="mt-12 flex flex-col gap-3">
          <button className="rounded-2xl bg-white/10 px-4 py-3 text-left text-sm text-white transition hover:bg-white/15">
            Dashboard
          </button>

          <button className="rounded-2xl px-4 py-3 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white">
            Sales
          </button>

          <button className="rounded-2xl px-4 py-3 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white">
            History
          </button>

          <button className="rounded-2xl px-4 py-3 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white">
            Reports
          </button>
        </nav>
      </div>
    </aside>
  );
}