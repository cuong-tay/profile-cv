import { TechGlyph } from "@/components/tech-glyph";
import { NeuralBackground } from "@/components/neural-background";

export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-base absolute inset-0" />
      <NeuralBackground />
      <div className="aurora-field absolute inset-0" />
      <div className="tech-grid absolute inset-0 opacity-55" />
      <div className="circuit-mask absolute inset-0 opacity-70" />
      <div className="noise-mask absolute inset-0 opacity-40" />
      <div className="radial-orb radial-orb-a absolute -left-32 top-0 h-[30rem] w-[30rem]" />
      <div className="radial-orb radial-orb-b absolute right-[-8rem] top-[12%] h-[32rem] w-[32rem]" />
      <div className="radial-orb radial-orb-c absolute bottom-[-10rem] left-[18%] h-[26rem] w-[26rem]" />
      <div className="wireframe-ring absolute left-[7%] top-[16%] hidden h-48 w-48 lg:block" />
      <div className="wireframe-ring wireframe-ring-b absolute right-[10%] top-[64%] hidden h-56 w-56 lg:block" />
      <TechGlyph glyph="terminal" className="absolute left-[8%] top-[22%] hidden lg:flex" />
      <TechGlyph glyph="nodes" className="absolute right-[14%] top-[18%] hidden xl:flex" />
      <TechGlyph glyph="database" className="absolute left-[5%] top-[72%] hidden lg:flex" />
      <TechGlyph glyph="cloud" className="absolute right-[7%] top-[56%] hidden lg:flex" />
      <div className="data-lane data-lane-a absolute left-[-8rem] top-[18%] h-px w-[54rem] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent" />
      <div className="data-lane data-lane-b absolute right-[-6rem] top-[44%] h-px w-[42rem] bg-gradient-to-r from-transparent via-violet-400/65 to-transparent" />
      <div className="data-lane data-lane-c absolute left-[14%] top-[76%] h-px w-[38rem] bg-gradient-to-r from-transparent via-emerald-400/65 to-transparent" />
      <div className="scan-beam absolute inset-x-0 top-[10%] h-32" />
      <div className="bg-fade absolute inset-x-0 bottom-0 h-80" />
    </div>
  );
}
