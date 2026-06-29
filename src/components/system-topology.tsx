const nodes = [
  { label: "React SPA", detail: "Client" },
  { label: "Spring Boot", detail: "API" },
  { label: "STOMP", detail: "Realtime" },
  { label: "AI Filter", detail: "Moderation" },
  { label: "R2 / AWS", detail: "Delivery" },
];

export function SystemTopology() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/15 bg-slate-950/45 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] uppercase text-slate-400">
        <span>Live System Map</span>
        <span className="flex items-center gap-2 text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.8)]" />
          Online
        </span>
      </div>

      <div className="relative grid gap-4">
        {nodes.map((node, index) => (
          <div key={node.label} className="relative">
            {index < nodes.length - 1 ? (
              <span className="flow-line absolute left-8 top-14 h-8 w-px bg-gradient-to-b from-cyan-400 to-emerald-400" />
            ) : null}
            <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-white/[0.07]">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 font-mono text-sm font-semibold text-cyan-200">
                0{index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs uppercase text-slate-400">{node.detail}</p>
                <p className="truncate text-lg font-semibold text-white">{node.label}</p>
              </div>
              <div className="hidden h-8 w-20 overflow-hidden rounded-full border border-white/10 bg-white/5 sm:block">
                <div className="signal-bars h-full w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 font-mono text-[11px] uppercase text-slate-400">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-white">JWT</p>
          <p>Auth</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-white">Redis</p>
          <p>Cache</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-white">MySQL</p>
          <p>Data</p>
        </div>
      </div>
    </div>
  );
}
