import React, { useContext, useState, useEffect } from "react";
import { MyContext } from "../../App";
import { useNavigate } from "react-router-dom";
// Icons: npm install lucide-react
import { 
  Layers, 
  Trophy, 
  ArrowUpRight, 
  LayoutGrid, 
  Clock, 
  Settings,
  ChevronRight
} from "lucide-react";

const Dashboard = () => {
  const { userData } = useContext(MyContext);
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Morning";
    if (hour < 17) return "Afternoon";
    return "Evening";
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 selection:bg-blue-500/30 font-sans p-4 md:p-8">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* TOP NAVIGATION BAR */}
        <nav className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <LayoutGrid size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">EDU<span className="text-blue-500">CORE</span></span>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
            <div className="hidden md:flex items-center gap-2 bg-slate-800/40 px-4 py-2 rounded-full border border-slate-700/50">
              <Clock size={14} className="text-blue-400" />
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <button className="hover:text-white transition-colors"><Settings size={20} /></button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-slate-500/30 p-[2px]">
                <div className="h-full w-full rounded-full bg-[#0f1115] flex items-center justify-center text-xs font-bold">
                    {userData?.name?.charAt(0) || "T"}
                </div>
            </div>
          </div>
        </nav>

        {/* HERO SECTION */}
        <header className="mb-10">
          <h2 className="text-slate-500 font-medium tracking-wide uppercase text-xs mb-2">System Overview</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Good {getGreeting()}, <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">{userData?.name?.split(' ')[0] || "Professor"}</span>
          </h1>
          <p className="text-slate-400 max-w-xl leading-relaxed">
            Your centralized command for academic management. Monitor student progression and finalize curriculum marks with precision.
          </p>
        </header>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* MAIN ACTION: MANAGE */}
          <button 
            onClick={() => navigate("/view-classes")}
            className="md:col-span-2 group relative overflow-hidden bg-slate-900/40 border border-slate-800 rounded-[2rem] p-8 text-left transition-all hover:bg-slate-800/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
          >
            <div className="relative z-10">
              <div className="mb-6 h-14 w-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-500">
                <Layers size={30} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Class Management</h3>
              <p className="text-slate-400 mb-8 max-w-sm">Access your active rosters, handle bulk student uploads, and input terminal marks.</p>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all">
                Enter Workspace <ChevronRight size={18} />
              </span>
            </div>
            {/* Abstract background element */}
            <div className="absolute top-0 right-0 p-8 text-slate-800 group-hover:text-blue-500/10 transition-colors">
                <Layers size={180} strokeWidth={1} />
            </div>
          </button>

          {/* SECONDARY ACTION: RESULTS */}
        

       

        </div>
      </div>
    </div>
  );
};

export default Dashboard;