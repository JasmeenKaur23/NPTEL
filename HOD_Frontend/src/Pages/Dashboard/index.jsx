// import React, { useEffect, useState, useContext } from "react";
// import CircularProgress from "@mui/material/CircularProgress";
// import StatCard from "../../Components/Dashboard_badge/StatCard.jsx";
// import { MyContext } from "../../App.jsx";

// const Dashboard = () => {
//   const { userData } = useContext(MyContext);

//   const [isLoading, setIsLoading] = useState(true);
//   const [dashboardData, setDashboardData] = useState({
//     totalFaculties: 0,
//     totalClasses: 0,
//     pendingResults: 0,
//     lockedResults: 0,
//     subjects: 0,
//     reports: 0,
//   });

//   // Dynamic greeting
//   const getGreeting = () => {
//     const hour = new Date().getHours();
//     if (hour < 12) return "Good Morning";
//     if (hour < 17) return "Good Afternoon";
//     return "Good Evening";
//   };

//   const greeting = getGreeting();
//   const userName = userData?.name || "";

//   useEffect(() => {
//     // Simulate API call to fetch dashboard stats
//     const fakeApiResponse = {
//       totalFaculties: 42,
//       totalClasses: 18,
//       pendingResults: 5,
//       lockedResults: 12,
//       subjects: 30,
//       reports: 9,
//     };
//     setDashboardData(fakeApiResponse);
//     setIsLoading(false);
//   }, []);

//   // Compute stats only when userData is available
//   const stats = React.useMemo(() => {
//     if (!userData) return [];

//     const baseStats = [
//       {
//         label: "Total Faculties",
//         value: dashboardData.totalFaculties,
//         path: "/all-faculties",
//         icon: (
//           <img
//             src="/people.png"
//             alt="faculties"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       },
//       {
//         label: "Total Classes",
//         value: dashboardData.totalClasses,
//         path: "/view-classes",
//         icon: (
//           <img
//             src="/classes.png"
//             alt="classes"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       },
//       {
//         label: "Subjects",
//         value: dashboardData.subjects,
//         path: "/create-subject",
//         icon: (
//           <img
//             src="/subjects.png"
//             alt="subjects"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       },
//       {
//         label: "Manage Faculty",
//         value: dashboardData.totalFaculties,
//         path: "/manage-faculty-assignments",
//         icon: (
//           <img
//             src="/teacher.png"
//             alt="faculty"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       },

//       {
//         label: "LOcked Results",
//         value: dashboardData.reports,
//         path:'/hod/locked-results',
//         icon: (
//           <img
//             src="/assign class.png"
//             alt="assign"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       },

//     ];

//     // Append SUPER_HOD-only card
//     if (userData.designation === "SUPER_HOD") {
//       baseStats.push({
//         label: "Create HOD",
//         value: "-",
//         path: "/superhod/create-hod",
//         icon: (
//           <img
//             src="/hod.png"
//             alt="hod"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       });
//     }
//     if (userData.designation === "SUPER_HOD") {
//       baseStats.push({
//         label: "Manage HOD",
//         value: "-",
//         path: "/superhod/all-hods",
//         icon: (
//           <img
//             src="/hod.png"
//             alt="hod"
//             className="bg-white p-1 rounded-md w-16 h-16"
//           />
//         ),
//       });
//     }

//     return baseStats;
//   }, [userData, dashboardData]);

//   if (!userData || isLoading) {
//     return (
//       <div className="flex items-center w-full !text-primary min-h-[600px] justify-center">
//         <CircularProgress color="inherit" />
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* WELCOME CARD */}
//       <div
//         className="w-full max-w-full mx-auto py-5 px-6 border h-[380px] border-[rgba(0,0,0,0.1)] flex items-center justify-between gap-8 mb-5 bg-cover bg-center relative overflow-hidden"
//         style={{ backgroundImage: "url('/agc_banner.png')" }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>

//         <div className="relative z-10 text-white flex flex-col">
//           {/* Greeting Section */}
//           <div className="flex items-center gap-4">
//             <div className="h-[60px] w-[60px] rounded-full bg-white text-black flex items-center justify-center text-[22px] font-bold">
//               {userName ? userName.charAt(0).toUpperCase() : "U"}
//             </div>
//             <div>
//               <h3 className="!text-[40px] sm:text-[35px] font-bold">
//                 {greeting}
//               </h3>
//               <h2 className="text-[32px] font-semibold">{userName}</h2>
//               <p className="text-[16px] opacity-80">
//                 Welcome back to your dashboard
//               </p>
//             </div>
//             <img
//               src="/waving-hand.png"
//               className="h-[50px] w-[50px]"
//               alt="wave"
//             />
//           </div>

//           {/* Marquee */}
//           <div className="mt-10 overflow-hidden bg-white text-[#323c57] rounded-md px-5 py-2 w-[700px]">
//             <div className="whitespace-nowrap animate-marquee font-bold text-[20px]">
//               3 new submissions today • 2 meetings scheduled • Department
//               performance up 12% •
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* STATS SECTION */}
//       <div
//         className="w-full max-w-full mx-auto border h-[600px] border-[rgba(0,0,0,0.1)] mb-5 bg-cover bg-center relative overflow-hidden"
//         style={{ backgroundImage: "url('/agc_bg.jpeg')" }}
//       >
//         <div className="absolute inset-0 moving-overlay"></div>

//         <div className="absolute top-44 bottom-10 left-0 w-full px-6 z-10">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1500px]">
//             {stats.map((item, index) => (
//               <StatCard key={index} {...item} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Dashboard;
import React, { useEffect, useState, useContext, useMemo } from "react";
import { MyContext } from "../../App.jsx";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Layers,
  Trophy,
  LayoutGrid,
  Clock,
  Settings,
  ChevronRight,
  Users,
  BookOpen,
  UserPlus,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

// Import your sub-sections (ensure paths are correct)
import ManageFacultyAssignments from "../ManageFacultyAssignment";
import ManageSubjects from "../ManageSubject";
import CreateHod from "../SuperAdmin/createHod.jsx";
import ManageHodWrapper from "../SuperAdmin/ManageHodWrapper.jsx";
import LockedResults from "../ViewLockedResult/index.jsx";
import FirstLoginChangePassword from "../auth/index.jsx";
import SuperHodProfile from "../auth/superhodprofile.jsx";
const Dashboard = () => {
  const { userData } = useContext(MyContext);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [time, setTime] = useState(new Date());

  const [dashboardData, setDashboardData] = useState({
    totalFaculties: 42,
    totalClasses: 18,
    subjects: 30,
    lockedResults: 12,
  });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    // Simulate API Load
    setTimeout(() => setIsLoading(false), 800);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Morning";
    if (hour < 17) return "Afternoon";
    return "Evening";
  };

  // Logic for conditional stats based on user role
  const menuItems = useMemo(() => {
    if (!userData) return [];

    const baseItems = [
      {
        id: "assignments",
        label: "Faculty Assignments",
        desc: "Manage which teachers handle specific sections and sessions.",
        icon: <Users size={28} />,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
      },
      {
        id: "subjects",
        label: "Curriculum/Subjects",
        desc: "Create, update, or delete subjects for various semesters.",
        icon: <BookOpen size={28} />,
        color: "text-indigo-400",
        bgColor: "bg-indigo-500/10",
      },
      // ADD THIS NEW ITEM HERE
      {
        id: "locked_results",
        label: "Locked Results",
        desc: "View and manage finalized academic results and reports.",
        icon: <ShieldCheck size={28} />,
        color: "text-red-400",
        bgColor: "bg-red-500/10",
      },
      {
        id: "profile",
        label: "My Profile",
        desc: "Update your account details and password.",
        icon: <Users size={28} />,
        color: "text-yellow-400",
        bgColor: "bg-yellow-500/10",
      },
    ];

    if (userData.designation === "SUPER_HOD") {
      baseItems.push({
        id: "manage_hod",
        label: "HOD Administration",
        desc: "Supervise Head of Departments and manage permissions.",
        icon: <ShieldCheck size={28} />,
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
      });
    }

    return baseItems;
  }, [userData]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f1115] flex items-center justify-center">
        <CircularProgress className="text-blue-500" />
      </div>
    );
  }

  if (!userData) return null;

  // 🔥 FIRST LOGIN CHECK HERE
  if (userData?.isFirstLogin) {
    return (
      <FirstLoginChangePassword onSuccess={() => window.location.reload()} />
    );
  }
  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 font-sans p-4 md:p-8">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* TOP NAVIGATION BAR */}
        <nav className="flex justify-between items-center mb-12">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setActiveTab("overview")}
          >
            <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <LayoutGrid size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white uppercase">
              Edu<span className="text-blue-500">Core</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
            <div className="hidden md:flex items-center gap-2 bg-slate-800/40 px-4 py-2 rounded-full border border-slate-700/50">
              <Clock size={14} className="text-blue-400" />
              {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
            {activeTab !== "overview" && (
              <button
                onClick={() => setActiveTab("overview")}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-all"
              >
                <ArrowLeft size={16} /> Back
              </button>
            )}
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 p-[2px]">
              <div className="h-full w-full rounded-full bg-[#0f1115] flex items-center justify-center text-xs font-bold text-white">
                {userData?.name?.charAt(0) || "U"}
              </div>
            </div>
          </div>
        </nav>

        {/* --- DYNAMIC RENDERING SYSTEM --- */}
        {activeTab === "overview" ? (
          <>
            <header className="mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
              <h2 className="text-slate-500 font-medium tracking-wide uppercase text-xs mb-2">
                Academic Portal
              </h2>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Good {getGreeting()},{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                  {userData?.name?.split(" ")[0]}
                </span>
              </h1>
              <p className="text-slate-400 max-w-xl leading-relaxed">
                Welcome to your centralized management hub. Control subjects,
                faculty assignments, and department performance from one screen.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* BIG BENTO CARD: Faculty Assignments */}
              <button
                onClick={() => setActiveTab("assignments")}
                className="md:col-span-2 group relative overflow-hidden bg-slate-900/40 border border-slate-800 rounded-[2rem] p-8 text-left transition-all hover:bg-slate-800/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="relative z-10">
                  <div className="mb-6 h-14 w-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-500">
                    <Users size={30} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Faculty Assignments
                  </h3>
                  <p className="text-slate-400 mb-8 max-w-sm">
                    Assign subjects to professors, manage session splits, and
                    track section loads.
                  </p>
                  <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-4 transition-all">
                    Open Management <ChevronRight size={18} />
                  </span>
                </div>
                <Users
                  size={180}
                  className="absolute top-0 right-0 p-8 text-slate-800 group-hover:text-blue-500/10 transition-colors"
                />
              </button>

              {/* STATS BENTO: Quick View */}
              <div className="bg-gradient-to-br from-slate-900 to-[#161920] border border-slate-800 rounded-[2rem] p-8">
                <h4 className="text-white font-bold mb-6 flex items-center gap-2">
                  <Trophy size={18} className="text-yellow-500" /> Snapshot
                </h4>
                <div className="space-y-6">
                  <div className="flex justify-between items-end border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm">
                      Active Faculties
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {dashboardData.totalFaculties}
                    </span>
                  </div>
                  <div className="flex justify-between items-end border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm">
                      Total Subjects
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {dashboardData.subjects}
                    </span>
                  </div>
                  <div className="flex justify-between items-end border-b border-slate-800 pb-4">
                    <span className="text-slate-400 text-sm">
                      Locked Results
                    </span>
                    <span className="text-2xl font-bold text-red-400">
                      {dashboardData.lockedResults}
                    </span>
                  </div>
                </div>
              </div>

              {/* SECONDARY ACTION CARDS */}
              {menuItems
                .filter((item) => item.id !== "assignments")
                .map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className="group bg-slate-900/40 border border-slate-800 rounded-[2rem] p-6 text-left transition-all hover:bg-slate-800/60 hover:border-indigo-500/40"
                  >
                    <div
                      className={`mb-4 h-12 w-12 ${item.bgColor} ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      {item.label}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                ))}
            </div>
          </>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-500 bg-white text-black rounded-3xl overflow-hidden shadow-2xl min-h-[600px]">
            {/* White Container for Sub-components to maintain their original UI compatibility */}
            <div className="p-2 border-b flex items-center bg-gray-50">
              <button
                onClick={() => setActiveTab("overview")}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-600"
              >
                <ArrowLeft size={20} />
              </button>
              <span className="ml-2 font-bold text-gray-500 uppercase text-xs tracking-widest">
                Editing Mode / {activeTab.replace("_", " ")}
              </span>
            </div>

            {activeTab === "assignments" && <ManageFacultyAssignments />}
            {activeTab === "subjects" && <ManageSubjects />}
            {activeTab === "manage_hod" && <ManageHodWrapper />}
            {activeTab === "profile" && <SuperHodProfile />}
            {/* ADD THIS CONDITION */}
            {activeTab === "locked_results" && <LockedResults />}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
