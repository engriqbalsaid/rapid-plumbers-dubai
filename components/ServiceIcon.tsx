import { Clock, Droplets, Flame, ShowerHead, Siren, Waves, Wrench, Toilet, SprayCan } from "lucide-react";
import type { Service } from "@/lib/data";

const map = { droplets: Droplets, waves: Waves, flame: Flame, wrench: Wrench, clock: Clock, siren: Siren, shower: ShowerHead, toilet: Toilet, spray: SprayCan };

export function ServiceIcon({ name, size = 32, className = "" }: { name: Service["icon"]; size?: number; className?: string }) {
  const I = map[name];
  return <I size={size} strokeWidth={1.4} className={className} />;
}
