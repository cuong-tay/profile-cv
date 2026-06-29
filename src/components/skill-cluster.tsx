import { SkillGroup } from "@/types/profile";

type SkillClusterProps = {
  group: SkillGroup;
};

export function SkillCluster({ group }: SkillClusterProps) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/42 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
        {group.title}
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
