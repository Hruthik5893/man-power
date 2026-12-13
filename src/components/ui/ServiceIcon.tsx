import {
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Coffee,
  Droplets,
  Factory,
  Flame,
  Hammer,
  Shield,
  ShieldCheck,
  Sparkles,
  Trees,
  Truck,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Sparkles,
  Factory,
  Wrench,
  Users,
  ShieldCheck,
  Droplets,
  Zap,
  Hammer,
  Trees,
  Truck,
  Coffee,
  Flame,
  Award,
  Shield,
  CheckCircle2,
  Clock,
};

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  const Icon = ICON_MAP[name] ?? Building2;
  return <Icon className={className} aria-hidden="true" />;
}
