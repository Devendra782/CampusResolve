import { cn } from "@/lib/utils";

const statusColors = {
  Pending: "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]",
  "In Progress": "bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.1)]",
  Resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]",
};

export const StatusBadge = ({ status, className }) => {
  return (
    <span className={cn(
      "px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 hover:scale-105",
      statusColors[status] || "bg-slate-100 text-slate-600 border-slate-200",
      className
    )}>
      <span className={cn(
         "w-1.5 h-1.5 rounded-full mr-2 inline-block animate-pulse",
         status === "Pending" ? "bg-blue-500" : status === "In Progress" ? "bg-purple-500" : "bg-emerald-500"
      )}></span>
      {status}
    </span>
  );
};