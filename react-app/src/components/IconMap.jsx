import {
  Activity,
  BarChart3,
  Clock,
  Cloud,
  Code2,
  Database,
  Layout,
  MapPin,
  Network,
  Router,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench
} from "lucide-react";

const ICON_MAP = {
  Activity,
  BarChart3,
  Clock,
  Cloud,
  Code2,
  Database,
  Layout,
  MapPin,
  Network,
  Router,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench
};

export function DynamicIcon({ name, className = "w-4 h-4", strokeWidth = 1.8 }) {
  const IconComponent = ICON_MAP[name] || ShieldCheck;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
