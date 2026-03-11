import { cn } from "@/lib/utils";

const priorityColors = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]",
  High: "bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]",
  Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export const PriorityBadge = ({ priority, className }) => {
  return (
    <span className={cn(
      "px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 hover:scale-105",
      priorityColors[priority] || "bg-slate-100 text-slate-600 border-slate-200",
      className
    )}>
      {priority}
    </span>
  );
};