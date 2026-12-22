import { WaveCanvas } from "@/components/background/wave-canvas";

export function SiteBackground() {
  return (
    <div className="no-print pointer-events-none fixed inset-0 -z-10">
      <WaveCanvas />
    </div>
  );
}

export function DarkSectionBackground() {
  return (
    <div
      data-theme="dark"
      className="no-print pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0)]"
    >
      <WaveCanvas className="fixed inset-0" />
    </div>
  );
}
