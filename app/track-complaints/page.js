"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getStudentComplaints } from "@/lib/firebaseUtils";
import { Navbar } from "@/components/Navbar";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { Search, ExternalLink, ArrowLeft } from "lucide-react";

export default function TrackComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (user) {
      fetchComplaints();
    }
  }, [user]);

  useEffect(() => {
    const res = complaints.filter(c => 
      c.title.toLowerCase().includes(search.toLowerCase()) || 
      c.category.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(res);
  }, [search, complaints]);

  const fetchComplaints = async () => {
    try {
      const data = await getStudentComplaints(user.uid);
      setComplaints(data);
      setFiltered(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 pb-12">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/dashboard" className="flex items-center text-gray-500 hover:text-gray-700 mb-6 transition">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>

          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Track My Complaints</h1>
              <p className="text-gray-500">View history and status of all your submitted issues</p>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search complaints..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/4"></div>
                </div>
              ))
            ) : filtered.length === 0 ? (
              <div className="col-span-full py-20 text-center bg-white rounded-xl border border-gray-100 shadow-sm">
                <p className="text-gray-500 italic">No complaints found matching your criteria.</p>
              </div>
            ) : (
              filtered.map((complaint) => (
                <div key={complaint.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {complaint.category}
                      </span>
                      <StatusBadge status={complaint.status} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{complaint.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">{complaint.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>Submitted: {complaint.createdAt?.toDate().toLocaleDateString()}</span>
                      <PriorityBadge priority={complaint.priority} />
                    </div>
                  </div>
                  <Link 
                    href={`/complaint/${complaint.id}`}
                    className="block w-full text-center py-3 bg-gray-50 hover:bg-blue-600 hover:text-white transition text-sm font-bold text-gray-700 border-t border-gray-100"
                  >
                    VIEW FULL DETAILS
                  </Link>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}