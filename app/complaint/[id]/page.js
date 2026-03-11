"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getComplaintById, updateComplaintStatus } from "@/lib/firebaseUtils";
import { Navbar } from "@/components/Navbar";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, Calendar, User, MessageSquare, Image as ImageIcon, CheckCircle, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function ComplaintDetails() {
  const params = useParams();
  const { id } = params;
  const { user, userData } = useAuth();
  const router = useRouter();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  const isAdmin = userData?.role === "Admin";

  useEffect(() => {
    if (user && id) {
      fetchComplaint();
    }
  }, [user, id]);

  const fetchComplaint = async () => {
    try {
      const data = await getComplaintById(id);
      if (data) {
        setComplaint(data);
        setStatus(data.status);
        setNotes(data.resolutionNotes || "");
      } else {
        toast.error("Complaint not found");
        router.push(isAdmin ? "/admin" : "/dashboard");
      }
    } catch (error) {
      console.error("Error fetching complaint:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    
    setUpdating(true);
    try {
      await updateComplaintStatus(id, status, notes);
      toast.success("Complaint updated successfully!");
      fetchComplaint();
    } catch (error) {
      toast.error(error.message);
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!complaint) return null;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 pb-12">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link 
            href={isAdmin ? "/admin" : "/dashboard"} 
            className="flex items-center text-gray-500 hover:text-gray-700 mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-white">
                  <h1 className="text-xl font-bold text-gray-900">Complaint Details</h1>
                  <div className="flex space-x-2">
                    <PriorityBadge priority={complaint.priority} />
                    <StatusBadge status={complaint.status} />
                  </div>
                </div>
                
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{complaint.title}</h2>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {complaint.createdAt?.toDate().toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {complaint.userName || "Unknown"}
                      </span>
                      <span className="flex items-center font-medium text-blue-600 bg-blue-50 px-2 rounded">
                        {complaint.category}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-gray-50 pt-6">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">Description</h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{complaint.description}</p>
                  </div>

                  {complaint.imageURL && (
                    <div className="border-t border-gray-50 pt-6">
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Proof Image
                      </h3>
                      <div className="rounded-lg overflow-hidden border border-gray-200">
                        <img src={complaint.imageURL} alt="Complaint Proof" className="w-full h-auto max-h-96 object-contain bg-gray-50" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
                  Resolution & Timeline
                </h3>
                
                <div className="space-y-8 relative">
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>

                  <div className="relative flex items-start pl-10">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Complaint Submitted</h4>
                      <p className="text-xs text-gray-500">{complaint.createdAt?.toDate().toLocaleString()}</p>
                      <p className="mt-1 text-sm text-gray-600">Your complaint has been successfully logged into the system.</p>
                    </div>
                  </div>

                  {complaint.status !== "Pending" && (
                    <div className="relative flex items-start pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-yellow-100 border-2 border-white flex items-center justify-center">
                        <Clock className="w-3 h-3 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">Status Updated: {complaint.status}</h4>
                        <p className="text-xs text-gray-500">{complaint.updatedAt?.toDate().toLocaleString()}</p>
                        {complaint.resolutionNotes && (
                          <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100 italic text-sm text-gray-700">
                            "{complaint.resolutionNotes}"
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {complaint.status === "Resolved" && (
                    <div className="relative flex items-start pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-100 border-2 border-white flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-green-700">Issue Resolved</h4>
                        <p className="text-xs text-gray-500">{complaint.updatedAt?.toDate().toLocaleString()}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-6">
              {isAdmin ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="font-bold text-gray-900 flex items-center">
                      <ShieldCheck className="w-5 h-5 mr-2 text-blue-600" />
                      Admin Action
                    </h3>
                  </div>
                  <form onSubmit={handleUpdate} className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Update Status</label>
                      <select
                        className="w-full border border-gray-300 rounded-md shadow-sm p-2 bg-white"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Resolution Notes</label>
                      <textarea
                        rows={4}
                        className="w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="Add notes about the resolution..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={updating}
                      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition"
                    >
                      {updating ? "Updating..." : "Update Complaint"}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                  <h3 className="font-bold text-gray-900 mb-4">Support Information</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    If you have any further updates about this issue, please contact the administration directly or wait for the status to change.
                  </p>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-xs text-blue-700 font-semibold mb-1 uppercase">Current Status</p>
                    <p className="text-sm text-blue-900 font-bold">{complaint.status}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}