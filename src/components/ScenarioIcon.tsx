import { RefreshCw, MessageSquareWarning, Wrench, Package, ReceiptText, Route } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  RefreshCw, MessageSquareWarning, Wrench, Package, ReceiptText, Route,
};

export function ScenarioIcon({ name, className }: { name: string; className?: string }) {
  const Icon = MAP[name] || Route;
  return <Icon className={className} />;
}
