"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getStudentComplaints } from "@/lib/firebaseUtils";
import { Navbar } from "@/components/Navbar";
import { DashboardStats } from "@/components/DashboardStats";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { Plus, ExternalLink, Sparkles, Activity, Info, LifeBuoy, Zap, Shield, ArrowUpRight } from "lucide-react";

export default function StudentDashboard() {
  const { user, userData } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    if (user) {
      fetchComplaints();
    }
  }, [user]);

  const fetchComplaints = async () => {
    try {
      const data = await getStudentComplaints(user.uid);
      setComplaints(data);
      
      const newStats = {
        total: data.length,
        pending: data.filter(c => c.status === "Pending").length,
        inProgress: data.filter(c => c.status === "In Progress").length,
        resolved: data.filter(c => c.status === "Resolved").length,
      };
      setStats(newStats);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-12">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="space-y-2">
                   <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                      Welcome, {userData?.name?.split(' ')[0]}
                   </h1>
                   <p className="text-slate-500 font-medium">
                      Manage your complaints and track their resolution progress.
                   </p>
                </div>

                <Link
                  href="/submit-complaint"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-sm active:scale-95"
                >
                  <Plus className="w-5 h-5" />
                  New Complaint
                </Link>
             </div>
          </div>

          <DashboardStats stats={stats} />

          {/* Core Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            {/* Recent Complaints */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                     <Activity className="w-5 h-5 text-blue-600" />
                     <h2 className="text-xl font-bold text-slate-900">Recent Complaints</h2>
                  </div>
                  <span className="text-sm font-medium text-slate-500">{complaints.length} Total</span>
               </div>

               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                           <th className="px-8 py-4">Complaint</th>
                           <th className="px-8 py-4">Status</th>
                           <th className="px-8 py-4 text-right">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {loading ? (
                           <tr><td colSpan="3" className="py-20 text-center"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600 mx-auto"></div></td></tr>
                        ) : complaints.length === 0 ? (
                           <tr><td colSpan="3" className="py-20 text-center text-slate-400 font-medium">No complaints found</td></tr>
                        ) : (
                           complaints.map((c) => (
                              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                                 <td className="px-8 py-6">
                                    <div className="flex flex-col gap-1">
                                       <span className="font-bold text-slate-900 line-clamp-1">{c.title}</span>
                                       <div className="flex items-center gap-2 text-xs text-slate-500">
                                          <span>{c.category}</span>
                                          <span>•</span>
                                          <span>{c.createdAt?.toDate().toLocaleDateString()}</span>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-8 py-6">
                                    <div className="flex gap-2">
                                       <StatusBadge status={c.status} />
                                       <PriorityBadge priority={c.priority} />
                                    </div>
                                 </td>
                                 <td className="px-8 py-6 text-right">
                                    <Link href={`/complaint/${c.id}`} className="inline-flex items-center text-blue-600 font-bold text-sm hover:underline">
                                       View Details <ArrowUpRight className="w-4 h-4 ml-1" />
                                    </Link>
                                 </td>
                              </tr>
                           ))
                        )}
                     </tbody>
                  </table>
               </div>
            </div>

            {/* Support Panel */}
            <div className="lg:col-span-1 space-y-8">
               <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold mb-6 text-slate-900">System Information</h3>
                  <div className="space-y-6">
                     {[
                        { label: "Admin Status", value: "Online", color: "text-emerald-600" },
                        { label: "Avg Resolution", value: "18.4 Hours", color: "text-blue-600" },
                        { label: "System Security", value: "Protected", color: "text-emerald-600" }
                     ].map((s, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-4">
                           <span className="text-sm font-medium text-slate-500">{s.label}</span>
                           <span className={`text-sm font-bold ${s.color}`}>{s.value}</span>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="bg-slate-900 rounded-2xl p-8 shadow-sm text-white">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                     <LifeBuoy className="text-white w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                  <p className="text-slate-400 text-sm font-medium mb-8">If you're facing any urgent issues or need technical assistance, our support team is here for you.</p>
                  <button className="w-full py-4 bg-white text-slate-900 font-bold rounded-xl text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                     Contact Support <Zap className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}