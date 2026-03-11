import { AlertCircle, Clock, CheckCircle, List, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export const DashboardStats = ({ stats }) => {
  const cards = [
    { 
      title: "Total Complaints", 
      value: stats.total || 0, 
      icon: List, 
      color: "text-blue-500", 
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    { 
      title: "Pending Approval", 
      value: stats.pending || 0, 
      icon: Clock, 
      color: "text-amber-500", 
      bg: "bg-amber-50",
      border: "border-amber-100",
    },
    { 
      title: "In Progress", 
      value: stats.inProgress || 0, 
      icon: AlertCircle, 
      color: "text-indigo-500", 
      bg: "bg-indigo-50",
      border: "border-indigo-100",
    },
    { 
      title: "Resolved Cases", 
      value: stats.resolved || 0, 
      icon: CheckCircle, 
      color: "text-emerald-500", 
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {cards.map((card) => (
        <div 
          key={card.title} 
          className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center gap-4">
             <div className={cn("p-3 rounded-xl", card.bg)}>
               <card.icon className={cn("w-6 h-6", card.color)} />
             </div>
             <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{card.title}</p>
                <h3 className="text-3xl font-bold text-slate-900 mt-1">{card.value}</h3>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};