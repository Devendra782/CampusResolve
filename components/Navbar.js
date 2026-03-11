"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/firebase/config";
import { signOut as firebaseSignOut } from "firebase/auth";
import { LogOut, LayoutDashboard, PlusCircle, Shield, Menu, X, User, Bell, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const router = useRouter();
  const { user, userData } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await firebaseSignOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!user) return null;

  const isAdmin = userData?.role === "Admin";

  return (
    <nav className="sticky top-0 z-[100] px-6 py-4">
      <div className="max-w-7xl mx-auto bg-slate-900 border border-white/10 rounded-2xl px-8 py-3 shadow-xl backdrop-blur-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-12">
            <Link href={isAdmin ? "/admin" : "/dashboard"} className="flex items-center group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3 transition-all duration-300">
                <Shield className="text-white w-4 h-4" />
              </div>
              <div className="flex flex-col">
                 <span className="text-base font-bold tracking-tight text-white uppercase leading-none">CampusResolve</span>
                 <span className="text-[8px] font-bold tracking-widest text-blue-400 uppercase mt-1">Institutional Portal</span>
              </div>
            </Link>
            
            <div className="hidden lg:flex items-center gap-2">
              {!isAdmin ? (
                <>
                  <NavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
                  <NavLink href="/submit-complaint" icon={<PlusCircle className="w-4 h-4" />} label="Submit" />
                  <NavLink href="/track-complaints" icon={<Search className="w-4 h-4" />} label="Track" />
                </>
              ) : (
                <NavLink href="/admin" icon={<Shield className="w-4 h-4" />} label="Admin" />
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl">
               <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center border border-white/10">
                  <User className="w-3 h-3 text-white" />
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">{userData?.name || "User"}</span>
                  <span className="text-[8px] font-medium text-slate-500 uppercase">{userData?.role || "Student"}</span>
               </div>
            </div>

            <div className="h-6 w-px bg-white/10 hidden sm:block"></div>

            <div className="flex items-center gap-2">
               <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors">
                  <Bell className="w-4 h-4" />
               </button>
               <button
                 onClick={handleLogout}
                 className="p-2 rounded-lg bg-white/5 text-slate-400 hover:bg-rose-600/20 hover:text-rose-400 transition-all"
                 title="Logout"
               >
                 <LogOut className="w-4 h-4" />
               </button>
            </div>
            
            <div className="lg:hidden">
               <button 
                 onClick={() => setIsMenuOpen(!isMenuOpen)} 
                 className="p-2.5 rounded-xl bg-white/5 text-white"
               >
                  {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
               </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Dynamic Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-x-6 top-24 z-[110] bg-white border border-slate-200 p-6 rounded-2xl space-y-3 animate-in fade-in zoom-in duration-300 shadow-2xl">
           {!isAdmin ? (
                <>
                  <MobileNavLink href="/dashboard" label="Dashboard" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavLink href="/submit-complaint" label="Submit Complaint" onClick={() => setIsMenuOpen(false)} />
                  <MobileNavLink href="/track-complaints" label="Track Complaints" onClick={() => setIsMenuOpen(false)} />
                </>
              ) : (
                <MobileNavLink href="/admin" label="Admin Dashboard" onClick={() => setIsMenuOpen(false)} />
              )}
           <div className="h-px bg-slate-100 my-2"></div>
           <button 
             onClick={handleLogout}
             className="w-full text-left px-6 py-4 rounded-xl bg-rose-50 text-rose-600 font-bold text-sm"
           >
             Logout
           </button>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ href, icon, label }) => (
  <Link 
    href={href} 
    className="text-slate-400 hover:text-white px-4 py-2 text-xs font-medium transition-all rounded-lg hover:bg-white/5 flex items-center gap-2 group"
  >
    {icon}
    {label}
  </Link>
);

const MobileNavLink = ({ href, label, onClick }) => (
  <Link 
    href={href} 
    onClick={onClick} 
    className="block px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-blue-600 transition-all"
  >
    {label}
  </Link>
);