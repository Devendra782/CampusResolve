import Link from "next/link";
import { ArrowRight, CheckCircle, Shield, Globe, MousePointer2, ChevronRight, BarChart3, Zap, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">CampusResolve</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Features</Link>
            <Link href="#workflow" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">How it works</Link>
            <div className="h-4 w-px bg-slate-200"></div>
            <Link href="/login" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">Sign In</Link>
            <Link href="/signup" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-100 hover:shadow-lg hover:shadow-blue-200">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-10 animate-fade-in">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">The new standard for complaint management</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.05]">
            Digitalizing Complaint system for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Campus Issues.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium mb-12 leading-relaxed">
            A unified platform for students and administration to identify, track, and resolve campus issues in real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-10 py-4.5 bg-blue-600 text-white font-bold text-lg rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 hover:shadow-blue-200 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Start Reporting <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/login" 
              className="w-full sm:w-auto px-10 py-4.5 bg-white text-slate-900 font-bold text-lg rounded-2xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
              Access Portal
            </Link>
          </div>
        </div>
        
        {/* Simple Abstract Shape
        <div className="mt-20 max-w-5xl mx-auto relative group">
           <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-[2.5rem] blur-3xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-700"></div>
           <div className="relative bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden aspect-[16/9]">
              <div className="absolute inset-0 bg-slate-50/50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="p-4 bg-white rounded-3xl shadow-xl border border-slate-100 w-3/4">
                    <div className="flex items-center gap-4 mb-6">
                       <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><BarChart3 className="text-blue-600 w-5 h-5" /></div>
                       <div className="h-4 w-40 bg-slate-100 rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="h-24 bg-slate-50 rounded-2xl border border-slate-100"></div>
                       <div className="h-24 bg-slate-50 rounded-2xl border border-slate-100"></div>
                    </div>
                 </div>
              </div>
           </div>
        </div> */}
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Everything you need</h2>
            <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">Built to handle complex administrative workflows with a simple, student-first interface.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Smart Triage", 
                desc: "Automated issue categorization and priority assignment for faster response times.",
                icon: BarChart3,
                color: "bg-blue-600"
              },
              { 
                title: "Real-time Tracking", 
                desc: "Follow your complaint's progress from submission to resolution with live status updates.",
                icon: Globe,
                color: "bg-indigo-600"
              },
              { 
                title: "Evidence First", 
                desc: "Attach photos and media directly to your reports to provide clear context for admin teams.",
                icon: Shield,
                color: "bg-emerald-600"
              }
            ].map((f, i) => (
              <div key={i} className="p-10 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center mb-8 shadow-lg shadow-inherit/20`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium text-lg">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10 tracking-tight leading-tight">Report issues in <br />three simple steps.</h2>
              <div className="space-y-10">
                {[
                  { step: "01", title: "Identify & Snap", desc: "Take a photo of the infrastructure issue and provide a brief description." },
                  { step: "02", title: "Smart Routing", desc: "Our system automatically routes your report to the correct department." },
                  { step: "03", title: "Stay Informed", desc: "Get notified as maintenance teams pick up and resolve your report." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-8 group">
                    <span className="text-5xl font-bold text-blue-600/10 group-hover:text-blue-600/20 transition-colors duration-300">{s.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h4>
                      <p className="text-slate-500 font-medium text-lg leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
               <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full"></div>
               <div className="relative bg-slate-50 rounded-[3rem] p-4 border border-slate-100">
                  <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100">
                     <div className="flex items-center gap-4 mb-10">
                       <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shadow-inner"><MousePointer2 className="text-blue-600 w-6 h-6" /></div>
                       <div className="h-4 w-40 bg-slate-100 rounded-full"></div>
                     </div>
                     <div className="space-y-6">
                       <div className="h-40 w-full bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center group hover:border-blue-300 transition-colors cursor-pointer">
                         <div className="p-4 bg-white rounded-2xl shadow-sm mb-3 group-hover:scale-110 transition-transform"><Zap className="w-6 h-6 text-blue-600" /></div>
                         <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Drop Evidence Here</span>
                       </div>
                       <div className="h-14 w-full bg-blue-600 rounded-2xl shadow-lg shadow-blue-100"></div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-slate-900 text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-10 border-b border-slate-800 pb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CampusResolve</span>
            </div>
            <div className="flex gap-10">
              <Link href="#" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Contact Us</Link>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 font-medium">© 2024 CampusResolve Platform. Built for the modern institutional ecosystem.</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
                <Globe className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
