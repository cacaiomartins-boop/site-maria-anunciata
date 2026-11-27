import { Heart, Link2, Wind, Sprout, Users, Compass, Sun, Cloud } from "lucide-react";
import type { Theme } from "../data/themes";

const MAP = { heart: Heart, link: Link2, wind: Wind, sprout: Sprout, users: Users, compass: Compass, sun: Sun, cloud: Cloud };

export function ThemeIcon({ name, className = "" }: { name: Theme["icon"]; className?: string }) {
  const I = MAP[name];
  return <I className={className} strokeWidth={1.5} aria-hidden="true" />;
}
