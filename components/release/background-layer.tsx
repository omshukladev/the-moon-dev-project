import { BackgroundBeams } from "@/components/ui/background-beams";
import { Spotlight } from "@/components/ui/spotlight";

export function BackgroundLayer() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="lunar-grid-bg absolute inset-0" />
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="#E0E0FF"
      />
      <BackgroundBeams className="opacity-60" />
    </div>
  );
}
