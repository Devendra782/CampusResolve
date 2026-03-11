"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getAllComplaints } from "@/lib/firebaseUtils";
import { Navbar } from "@/components/Navbar";
import { DashboardStats } from "@/components/DashboardStats";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { Filter, Search, ExternalLink, Sparkles, ShieldCheck, Download, Calendar, User, Hash, Zap, ArrowUpRight } from "lucide-react";

export default function AdminDashboard() {
  const { user, userData } = useAuth();
  const [allComplaints, setAllComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "All",
    priority: "All",
    category: "All",
    search: "",
  });
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    if (user && userData?.role === "Admin") {
      fetchComplaints();
    }
  }, [user, userData]);

  useEffect(() => {
    applyFilters();
  }, [filters, allComplaints]);

  const fetchComplaints = async () => {
    try {
      const data = await getAllComplaints();
      setAllComplaints(data);
      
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

  const applyFilters = () => {
    let result = [...allComplaints];

    if (filters.status !== "All") result = result.filter(c => c.status === filters.status);
    if (filters.priority !== "All") result = result.filter(c => c.priority === filters.priority);
    if (filters.category !== "All") result = result.filter(c => c.category === filters.category);
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(c => 
        c.title.toLowerCase().includes(searchLower) || 
        c.userName?.toLowerCase().includes(searchLower) ||
        c.id?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredComplaints(result);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <ProtectedRoute adminOnly={true}>
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-6 py-12">
          
          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                   Admin Dashboard
                </h1>
                <p className="text-slate-500 font-medium">
                   Monitor and manage all campus complaints from one central hub.
                </p>
              </div>
              
              <button
                onClick={fetchComplaints}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-900 font-bold rounded-xl shadow-sm hover:bg-slate-50 transition-all active:scale-95"
              >
                <Sparkles className="w-5 h-5 text-blue-600" />
                Refresh Data
              </button>
            </div>
          </div>

          <DashboardStats stats={stats} />

          {/* Filters */}
          <div className="bg-white rounded-2xl p-6 mb-8 border border-slate-200 shadow-sm">
             <div className="flex flex-col lg:flex-row gap-6 items-end">
                <div className="flex-1 space-y-2 w-full">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Search Complaints</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      name="search"
                      type="text"
                      placeholder="Search by ID, title, or student name..."
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-600 transition-all outline-none"
                      value={filters.search}
                      onChange={handleFilterChange}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap lg:flex-nowrap gap-4 w-full lg:w-auto">
                  <FilterSelect name="Status" value={filters.status} onChange={handleFilterChange} options={["All", "Pending", "In Progress", "Resolved"]} />
                  <FilterSelect name="Priority" value={filters.priority} onChange={handleFilterChange} options={["All", "Critical", "High", "Medium", "Low"]} />
                  <FilterSelect name="Category" value={filters.category} onChange={handleFilterChange} options={["All", "Infrastructure", "Hostel", "Academic", "Internet / IT", "Library", "Security"]} />
                </div>
             </div>
          </div>

          {/* Complaints Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white">
               <div>
                  <h2 className="text-xl font-bold text-slate-900">All Complaints</h2>
                  <p className="text-xs font-medium text-slate-500 mt-1">{filteredComplaints.length} cases found</p>
               </div>
               <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 font-bold text-xs rounded-lg border border-slate-200 hover:bg-slate-100 transition-all">
                  <Download className="w-4 h-4" /> Export CSV
               </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-8 py-4">Complaint Details</th>
                    <th className="px-8 py-4">Student</th>
                    <th className="px-8 py-4">Date</th>
                    <th className="px-8 py-4">Status & Priority</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr><td colSpan="5" className="py-20 text-center"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600 mx-auto"></div></td></tr>
                  ) : filteredComplaints.length === 0 ? (
                    <tr><td colSpan="5" className="py-20 text-center text-slate-400 font-medium">No complaints matching your filters</td></tr>
                  ) : (
                    filteredComplaints.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-6">
                           <div className="flex flex-col gap-1">
                              <span className="font-bold text-slate-900 line-clamp-1">{c.title}</span>
                              <div className="flex items-center gap-2 text-xs text-slate-500">
                                <span className="px-1.5 py-0.5 bg-slate-100 rounded">#{c.id?.slice(-6).toUpperCase()}</span>
                                <span>{c.category}</span>
                              </div>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs">
                                 {c.userName?.charAt(0) || "U"}
                              </div>
                              <span className="text-sm font-medium text-slate-700">{c.userName || "Student"}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className="text-sm text-slate-500">{c.createdAt?.toDate().toLocaleDateString()}</span>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex gap-2">
                              <StatusBadge status={c.status} />
                              <PriorityBadge priority={c.priority} />
                           </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <Link href={`/complaint/${c.id}`} className="inline-flex items-center text-blue-600 font-bold text-sm hover:underline">
                            Details <ArrowUpRight className="w-4 h-4 ml-1" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

const FilterSelect = ({ name, value, onChange, options }) => (
  <div className="flex flex-col gap-2 min-w-[160px] w-full lg:w-auto">
    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">{name}</label>
    <div className="relative">
      <select
        name={name.toLowerCase()}
        className="w-full appearance-none px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:border-blue-600 transition-all outline-none cursor-pointer"
        value={value}
        onChange={onChange}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
         <Filter className="w-3.5 h-3.5" />
      </div>
    </div>
  </div>
);