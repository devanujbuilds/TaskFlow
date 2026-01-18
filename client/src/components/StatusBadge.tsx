import { cn } from "@/lib/utils";

type Status = "pending" | "in_progress" | "completed";

const variants: Record<Status, string> = {
  pending: "bg-slate-100 text-slate-700 border-slate-200",
  in_progress: "bg-amber-50 text-amber-700 border-amber-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const labels: Record<Status, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  // Safe cast or fallback
  const s = (Object.keys(variants).includes(status) ? status : "pending") as Status;

  return (
    <span className={cn("px-3 py-1 rounded-full text-xs font-semibold border inline-flex items-center gap-1.5", variants[s], className)}>
      <span className={cn("w-1.5 h-1.5 rounded-full bg-current opacity-60")} />
      {labels[s]}
    </span>
  );
}
