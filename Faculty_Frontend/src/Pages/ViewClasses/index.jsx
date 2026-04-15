// // import React, { useEffect, useState } from "react";
// // import { fetchDataFromApi } from "../../utils/api";
// // import Dialog from "@mui/material/Dialog";
// // import AppBar from "@mui/material/AppBar";
// // import Toolbar from "@mui/material/Toolbar";
// // import IconButton from "@mui/material/IconButton";
// // import Typography from "@mui/material/Typography";
// // import { IoMdClose } from "react-icons/io";

// // import UploadMarks from "../uploadMarks";
// // import UploadStudents from "../uploadStudents";
// // import ViewStudents from "../ViewStudents";

// // const ViewClasses = () => {
// //   const [modal, setModal] = useState({
// //     open: false,
// //     type: "",
// //     classId: null
// //   });

// //   const [classes, setClasses] = useState([]);
// //   const [groupedClasses, setGroupedClasses] = useState({});
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [openSemester, setOpenSemester] = useState(null);

// //   // ---------------- SESSION ----------------
 
// //   const currentMonth = new Date().getMonth() + 1;
// // const currentYear = new Date().getFullYear();

// // // system start year (first year of your app)
// // const startYear = 2026;

// // // how many future years you want available
// // const futureYears = 8;

// // const years = Array.from(
// //   { length: currentYear - startYear + futureYears + 1 },
// //   (_, i) => startYear + i
// // );

// //   // ✅ auto detect current session
// //   const defaultHalf = currentMonth <= 6 ? "odd" : "even";

// //   const [selectedYear, setSelectedYear] = useState(currentYear);
// //   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

// //   // ✅ session generator
// //   const getSession = (year, half) => {
// //     return half === "odd"
// //       ? `${year}-01_${year}-06`
// //       : `${year}-07_${year}-12`;
// //   };

// //   const session = getSession(selectedYear, selectedHalf);

// //   // ---------------- LOAD CLASSES ----------------
// //   const loadClasses = async () => {
// //     try {
// //       setLoading(true);
// //       setError("");

// //       const res = await fetchDataFromApi(
// //         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
// //       );

// //       if (!res?.success) {
// //         setError(res?.message || "Failed to load classes");
// //         setGroupedClasses({});
// //         setClasses([]);
// //         return;
// //       }

// //       const classData = res.data || [];

// //       const grouped = classData.reduce((acc, cls) => {
// //         const semester = cls.semester;
// //         const section = cls.section?.toUpperCase() || "N/A";

// //         if (!acc[semester]) acc[semester] = {};
// //         if (!acc[semester][section]) acc[semester][section] = [];

// //         acc[semester][section].push(cls);
// //         return acc;
// //       }, {});

// //       setGroupedClasses(grouped);
// //       setClasses(classData);

// //     } catch (err) {
// //       setError("Server error while loading classes");
// //       setGroupedClasses({});
// //       setClasses([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadClasses();
// //     setOpenSemester(null); // reset accordion on session change
// //   }, [session]);

// //   // ---------------- UI HELPERS ----------------
// //   const toggleSemester = (semester) => {
// //     setOpenSemester(openSemester === semester ? null : semester);
// //   };

// //   const btnStyle = (bg) => ({
// //     padding: "6px 10px",
// //     border: "none",
// //     borderRadius: "6px",
// //     background: bg,
// //     color: "#fff",
// //     cursor: "pointer",
// //     fontSize: "12px",
// //   });

// //   // ---------------- STATES ----------------
// //   if (loading) return <p style={{ padding: "20px" }}>Loading classes...</p>;

// //   if (error)
// //     return (
// //       <div style={{ padding: "20px", color: "red" }}>
// //         <h3>{error}</h3>
// //       </div>
// //     );

// //   // ---------------- UI ----------------
// //   return (
// //     <>
// //       <div style={{ padding: "25px" }}>
// //         <h2 style={{ marginBottom: "20px" }}>My Assigned Classes</h2>

// //         {/* SESSION SELECT */}
// //         <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
// //           <select
// //             value={selectedYear}
// //             onChange={(e) => setSelectedYear(Number(e.target.value))}
// //           >
// //             {years.map((yr) => (
// //               <option key={yr} value={yr}>{yr}</option>
// //             ))}
// //           </select>

// //           <select
// //             value={selectedHalf}
// //             onChange={(e) => setSelectedHalf(e.target.value)}
// //           >
// //             <option value="odd">Jan–Jun</option>
// //             <option value="even">Jul–Dec</option>
// //           </select>

// //           <span style={{ fontWeight: "600" }}>
// //             Session: {session}
// //           </span>
// //         </div>

// //         {/* CLASSES */}
// //         {Object.keys(groupedClasses).length === 0 ? (
// //           <p>No classes found for selected session</p>
// //         ) : (
// //           Object.keys(groupedClasses).map((semester) => (
// //             <div
// //               key={semester}
// //               style={{
// //                 border: "1px solid #ddd",
// //                 borderRadius: "10px",
// //                 marginBottom: "15px",
// //               }}
// //             >
// //               {/* HEADER */}
// //               <div
// //                 onClick={() => toggleSemester(semester)}
// //                 style={{
// //                   padding: "15px",
// //                   background: "#f5f7fb",
// //                   cursor: "pointer",
// //                   display: "flex",
// //                   justifyContent: "space-between",
// //                   fontWeight: "600",
// //                 }}
// //               >
// //                 <span>Semester {semester}</span>
// //                 <span>{openSemester === semester ? "CLOSE" : "SHOW"}</span>
// //               </div>

// //               {/* BODY */}
// //               {openSemester === semester && (
// //                 <div style={{ padding: "20px" }}>
// //                   {Object.keys(groupedClasses[semester]).map((section) => (
// //                     <div key={section} style={{ marginBottom: "20px" }}>
// //                       <h4>Section {section}</h4>

// //                       <div
// //                         style={{
// //                           display: "grid",
// //                           gridTemplateColumns:
// //                             "repeat(auto-fill, minmax(350px,1fr))",
// //                           gap: "15px",
// //                         }}
// //                       >
// //                         {groupedClasses[semester][section].map((cls) => (
// //                           <div
// //                             key={cls._id}
// //                             style={{
// //                               padding: "15px",
// //                               background: "#b4c6e4",
// //                               borderRadius: "10px",
// //                             }}
// //                           >
// //                             <h4>{cls.subject}</h4>

// //                             <p><b>Code:</b> {cls.subjectCode}</p>
// //                             <p><b>Faculty:</b> {cls.facultyId?.name || "N/A"}</p>

// //                             <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
// //                               <button
// //                                 onClick={() =>
// //                                   setModal({ open: true, type: "view", classId: cls._id })
// //                                 }
// //                                 style={btnStyle("#1e90ff")}
// //                               >
// //                                 View Students
// //                               </button>

// //                               <button
// //                                 onClick={() =>
// //                                   setModal({ open: true, type: "uploadStudents", classId: cls._id })
// //                                 }
// //                                 style={btnStyle("#2ed573")}
// //                               >
// //                                 Upload Students
// //                               </button>

// //                               <button
// //                                 onClick={() =>
// //                                   setModal({ open: true, type: "uploadMarks", classId: cls._id })
// //                                 }
// //                                 style={btnStyle("#ffa502")}
// //                               >
// //                                 Upload Marks
// //                               </button>
// //                             </div>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>
// //           ))
// //         )}
// //       </div>

// //       {/* MODAL */}
// //       <Dialog fullScreen open={modal.open}>
// //         <AppBar sx={{ position: "relative" }}>
// //           <Toolbar>
// //             <IconButton
// //               edge="start"
// //               color="inherit"
// //               onClick={() =>
// //                 setModal({ open: false, type: "", classId: null })
// //               }
// //             >
// //               <IoMdClose />
// //             </IconButton>

// //             <Typography sx={{ ml: 2 }}>
// //               {modal.type === "view" && "Students List"}
// //               {modal.type === "uploadStudents" && "Upload Students"}
// //               {modal.type === "uploadMarks" && "Upload Marks"}
// //             </Typography>
// //           </Toolbar>
// //         </AppBar>

// //         <div style={{ padding: "20px" }}>
// //           {modal.type === "view" && (
// //             <ViewStudents classId={modal.classId} session={session} />
// //           )}

// //           {modal.type === "uploadStudents" && (
// //             <UploadStudents classId={modal.classId} session={session} />
// //           )}

// //           {modal.type === "uploadMarks" && (
// //             <UploadMarks classId={modal.classId} session={session} />
// //           )}
// //         </div>
// //       </Dialog>
// //     </>
// //   );
// // };

// // export default ViewClasses;




// WORKING WORKING WORKING








// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi } from "../../utils/api";
// import { Dialog, AppBar, Toolbar, IconButton, Typography, Slide } from "@mui/material";
// import { IoMdClose } from "react-icons/io";
// import { 
//   Users, 
//   UploadCloud, 
//   FileSpreadsheet, 
//   BookOpen, 
//   ChevronRight, 
//   Layers,
//   Search,
//   History,
//   Activity
// } from "lucide-react";

// import UploadMarks from "../uploadMarks";
// import UploadStudents from "../uploadStudents";
// import ViewStudents from "../ViewStudents";
// import MarksConversion from "../MarksConversion";

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });

// const ViewClasses = () => {
//   const [modal, setModal] = useState({ open: false, type: "", classId: null });
//   const [groupedClasses, setGroupedClasses] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [openSemester, setOpenSemester] = useState(null);

//   // ---------------- LOCKED SESSION LOGIC ----------------
//   const currentYear = new Date().getFullYear();
//   const currentMonth = new Date().getMonth() + 1;
//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";

//   // State only controls the half (Jan-Jun vs Jul-Dec)
//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);
  
//   // Year is fixed to currentYear as per your request
//   const session = selectedHalf === "odd" 
//     ? `${currentYear}-01_${currentYear}-06` 
//     : `${currentYear}-07_${currentYear}-12`;

//   const loadClasses = async () => {
//     try {
//       setLoading(true);
//       const res = await fetchDataFromApi(`/api/faculty/view-classes?session=${encodeURIComponent(session)}`);
//       if (res?.success) {
//         const grouped = (res.data || []).reduce((acc, cls) => {
//           const sem = cls.semester;
//           const sec = cls.section?.toUpperCase() || "A";
//           if (!acc[sem]) acc[sem] = {};
//           if (!acc[sem][sec]) acc[sem][sec] = [];
//           acc[sem][sec].push(cls);
//           return acc;
//         }, {});
//         setGroupedClasses(grouped);
//       }
//     } catch (err) {
//       console.error("Error loading classes");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadClasses();
//     setOpenSemester(null);
//   }, [session]);

//   return (
//     <div className="min-h-screen bg-[#F8F9FB] text-[#1A1C1E] font-sans p-4 md:p-10">
//       <div className="max-w-7xl mx-auto">
        
//         {/* HEADER SECTION */}
//         <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
//           <div className="flex items-center gap-5">
//             <div className="h-14 w-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
//               <Activity size={28} />
//             </div>
//             <div>
//               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Active Courses</h1>
//               <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Academic Year {currentYear}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             {/* ARCHIVE BUTTON */}
//             <button 
//               onClick={() => setModal({ open: true, type: "archive" })}
//               className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
//             >
//               <History size={16} /> Previous Records
//             </button>

//             {/* SESSION TOGGLE (STAY 2026 ONLY) */}
//             <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
//               <ToggleTab active={selectedHalf === "odd"} onClick={() => setSelectedHalf("odd")} label="Jan – Jun" />
//               <ToggleTab active={selectedHalf === "even"} onClick={() => setSelectedHalf("even")} label="Jul – Dec" />
//             </div>
//           </div>
//         </header>

//         {loading ? (
//             <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Syncing active session...</div>
//         ) : (
//           <div className="space-y-4">
//             {Object.keys(groupedClasses).length === 0 ? (
//               <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-16 text-center text-slate-400 font-bold">
//                 No active classes found for this half.
//               </div>
//             ) : (
//               Object.keys(groupedClasses).sort().map((semester) => (
//                 <div key={semester} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden">
//                   <button 
//                     onClick={() => setOpenSemester(openSemester === semester ? null : semester)}
//                     className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">S{semester}</div>
//                       <span className="text-lg font-black text-slate-800">Semester {semester}</span>
//                     </div>
//                     <ChevronRight size={20} className={`text-slate-300 transition-transform ${openSemester === semester ? "rotate-90 text-blue-600" : ""}`} />
//                   </button>

//                   {openSemester === semester && (
//                     <div className="p-6 bg-[#FCFDFF] border-t border-slate-50">
//                       {Object.keys(groupedClasses[semester]).map((section) => (
//                         <div key={section} className="mb-6 last:mb-0">
//                           <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3 px-2">Section {section}</p>
//                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                             {groupedClasses[semester][section].map((cls) => (
//                               <ClassCard key={cls._id} cls={cls} onAction={(type) => setModal({ open: true, type, classId: cls._id })} />
//                             ))}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))
//             )}
//           </div>
//         )}
//       </div>

//       {/* MODAL SYSTEM */}
//       <Dialog fullScreen open={modal.open} TransitionComponent={Transition} PaperProps={{ sx: { bgcolor: '#F8F9FB' } }}>
//         <AppBar elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #E2E8F0' }}>
//           <Toolbar className="max-w-7xl mx-auto w-full flex justify-between">
//             <div className="flex items-center gap-2">
//               <IconButton onClick={() => setModal({ open: false, type: "", classId: null })} sx={{ color: '#0f172a' }}>
//                 <IoMdClose />
//               </IconButton>
//               <Typography sx={{ color: '#0f172a', fontWeight: 900, textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
//                 {modal.type === "archive" ? "Historical Data Archive" : "Class Management"}
//               </Typography>
//             </div>
//           </Toolbar>
//         </AppBar>
//         <div className="p-4 md:p-10 max-w-7xl mx-auto w-full">
//           {modal.type === "archive" ? (
//              <div className="text-center py-20">
//                 <History size={48} className="mx-auto text-slate-300 mb-4" />
//                 <h2 className="text-xl font-black text-slate-800">Archive Coming Soon</h2>
//                 <p className="text-slate-400">Previous year data is being indexed for migration.</p>
//              </div>
//           ) : (
//             <>
//              {modal.type === "view" && (
//   <ViewStudents classId={modal.classId} session={session} />
// )}

// {modal.type === "uploadStudents" && (
//   <UploadStudents classId={modal.classId} session={session} />
// )}

// {modal.type === "uploadMarks" && (
//   <UploadMarks classId={modal.classId} session={session} />
// )} {modal.type === "viewStudents" && (
//   <ViewStudents classId={modal.classId} session={session} />
// )}  {modal.type === "markspage" && (
//   <MarksConversion classId={modal.classId} session={session} />
// )}  </>
//           )}
//         </div>
//       </Dialog>
//     </div>
//   );
// };

// /* --- CLEAN COMPONENTS --- */

// const ToggleTab = ({ active, onClick, label }) => (
//   <button 
//     onClick={onClick}
//     className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
//   >
//     {label}
//   </button>
// );

// const ClassCard = ({ cls, onAction }) => (
//   <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all">
//     <div className="flex justify-between mb-4">
//       <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded tracking-tighter uppercase">{cls.subjectCode}</span>
//       <button onClick={() => onAction("view")} className="text-slate-300 hover:text-blue-600 transition-colors"><Search size={16} /></button>
//     </div>
//     <h3 className="text-lg font-black text-slate-800 leading-tight mb-6">{cls.subject}</h3>
//     <div className="flex gap-2">
//       <button onClick={() => onAction("uploadStudents")} className="flex-1 bg-slate-50 text-slate-500 py-3 rounded-xl text-[9px] font-black uppercase hover:bg-emerald-50 hover:text-emerald-600 transition-all">Enroll</button>
//       <button onClick={() => onAction("uploadMarks")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">Marks</button>
//       <button onClick={() => onAction("viewStudents")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">View</button>
//       <button onClick={() => onAction("markspage")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">marks</button>
//     </div>
//   </div>
// );

// export default ViewClasses;

///WPEKOMG WOKING

// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi } from "../../utils/api";
// import { Dialog, AppBar, Toolbar, IconButton, Typography, Slide } from "@mui/material";
// import { IoMdClose } from "react-icons/io";
// import { Activity, History, ChevronRight, UploadCloud, BookOpen, Search } from "lucide-react";

// import UploadMarks from "../uploadMarks";
// import UploadStudents from "../uploadStudents";
// import ViewStudents from "../ViewStudents";
// import MarksConversion from "../MarksConversion";

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });

// const ViewClasses = () => {
//   const [modal, setModal] = useState({ open: false, type: "", classId: null });
//   const [groupedClasses, setGroupedClasses] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [openSemester, setOpenSemester] = useState(null);

//   const currentYear = new Date().getFullYear();
//   const currentMonth = new Date().getMonth() + 1;
//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";

//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

//   const session = selectedHalf === "odd" 
//     ? `${currentYear}-01_${currentYear}-06` 
//     : `${currentYear}-07_${currentYear}-12`;

//   const loadClasses = async () => {
//     try {
//       setLoading(true);
//       const res = await fetchDataFromApi(`/api/faculty/view-classes?session=${encodeURIComponent(session)}`);
//       if (res?.success) {
//         const grouped = (res.data || []).reduce((acc, cls) => {
//           const sem = cls.semester;
//           const sec = cls.section?.toUpperCase() || "A";
//           if (!acc[sem]) acc[sem] = {};
//           if (!acc[sem][sec]) acc[sem][sec] = [];
//           acc[sem][sec].push(cls);
//           return acc;
//         }, {});
//         setGroupedClasses(grouped);
//       }
//     } catch (err) {
//       console.error("Error loading classes");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadClasses();
//     setOpenSemester(null);
//   }, [session]);

//   return (
//     <div className="min-h-screen bg-[#F8F9FB] text-[#1A1C1E] font-sans p-4 md:p-10">
//       <div className="max-w-7xl mx-auto">
//         <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
//           <div className="flex items-center gap-5">
//             <div className="h-14 w-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
//               <Activity size={28} />
//             </div>
//             <div>
//               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Active Courses</h1>
//               <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Academic Year {currentYear}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <button 
//               onClick={() => setModal({ open: true, type: "archive" })}
//               className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
//             >
//               <History size={16} /> Previous Records
//             </button>

//             <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
//               <ToggleTab active={selectedHalf === "odd"} onClick={() => setSelectedHalf("odd")} label="Jan – Jun" />
//               <ToggleTab active={selectedHalf === "even"} onClick={() => setSelectedHalf("even")} label="Jul – Dec" />
//             </div>
//           </div>
//         </header>

//         {loading ? (
//           <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Syncing active session...</div>
//         ) : (
//           <div className="space-y-4">
//             {Object.keys(groupedClasses).length === 0 ? (
//               <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-16 text-center text-slate-400 font-bold">
//                 No active classes found for this half.
//               </div>
//             ) : (
//               Object.keys(groupedClasses).sort().map((semester) => (
//                 <div key={semester} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden">
//                   <button 
//                     onClick={() => setOpenSemester(openSemester === semester ? null : semester)}
//                     className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">S{semester}</div>
//                       <span className="text-lg font-black text-slate-800">Semester {semester}</span>
//                     </div>
//                     <ChevronRight size={20} className={`text-slate-300 transition-transform ${openSemester === semester ? "rotate-90 text-blue-600" : ""}`} />
//                   </button>

//                   {openSemester === semester && (
//                     <div className="p-6 bg-[#FCFDFF] border-t border-slate-50">
//                       {Object.keys(groupedClasses[semester]).map((section) => (
//                         <div key={section} className="mb-8 last:mb-0">
//                           <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4 px-2">Section {section}</p>

//                           {/* Enroll Students Button - One per Section */}
//                           <div className="mb-4 flex justify-end">
//                             <button 
//                               onClick={() => setModal({ open: true, type: "uploadStudents", classId: groupedClasses[semester][section][0]?._id })}
//                               className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-2xl transition-all"
//                             >
//                               <UploadCloud size={18} />
//                               Enroll Students
//                             </button>
//                           </div>

//                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                             {groupedClasses[semester][section].map((cls) => (
//                               <ClassCard 
//                                 key={cls._id} 
//                                 cls={cls} 
//                                 onAction={(type) => setModal({ open: true, type, classId: cls._id })} 
//                               />
//                             ))}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))
//             )}
//           </div>
//         )}
//       </div>

//       {/* MODAL */}
//       <Dialog fullScreen open={modal.open} TransitionComponent={Transition} PaperProps={{ sx: { bgcolor: '#F8F9FB' } }}>
//         <AppBar elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #E2E8F0' }}>
//           <Toolbar className="max-w-7xl mx-auto w-full flex justify-between">
//             <div className="flex items-center gap-2">
//               <IconButton onClick={() => setModal({ open: false, type: "", classId: null })} sx={{ color: '#0f172a' }}>
//                 <IoMdClose />
//               </IconButton>
//               <Typography sx={{ color: '#0f172a', fontWeight: 900, textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
//                 {modal.type === "archive" ? "Historical Data Archive" : "Class Management"}
//               </Typography>
//             </div>
//           </Toolbar>
//         </AppBar>

//         <div className="p-4 md:p-10 max-w-7xl mx-auto w-full">
//           {modal.type === "archive" ? (
//             <div className="text-center py-20">
//               <History size={48} className="mx-auto text-slate-300 mb-4" />
//               <h2 className="text-xl font-black text-slate-800">Archive Coming Soon</h2>
//             </div>
//           ) : (
//             <>
//               {modal.type === "view" && <ViewStudents classId={modal.classId} session={session} />}
//               {modal.type === "uploadStudents" && <UploadStudents classId={modal.classId} session={session} />}
//               {modal.type === "uploadMarks" && <UploadMarks classId={modal.classId} session={session} />}
//               {modal.type === "viewStudents" && <ViewStudents classId={modal.classId} session={session} />}
//               {modal.type === "markspage" && <MarksConversion classId={modal.classId} session={session} />}
//             </>
//           )}
//         </div>
//       </Dialog>
//     </div>
//   );
// };

// /* Sub Components */
// const ToggleTab = ({ active, onClick, label }) => (
//   <button 
//     onClick={onClick}
//     className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
//   >
//     {label}
//   </button>
// );

// const ClassCard = ({ cls, onAction }) => (
//   <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all">
//     <div className="flex justify-between mb-4">
//       <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded tracking-tighter uppercase">{cls.subjectCode}</span>
//       <button onClick={() => onAction("view")} className="text-slate-300 hover:text-blue-600 transition-colors">
//         <BookOpen size={18} />
//       </button>
//     </div>
//     <h3 className="text-lg font-black text-slate-800 leading-tight mb-6">{cls.subject}</h3>
    
//     <div className="flex gap-2">
//       <button onClick={() => onAction("uploadStudents")} className="flex-1 bg-slate-50 text-slate-500 py-3 rounded-xl text-[9px] font-black uppercase hover:bg-emerald-50 hover:text-emerald-600 transition-all">Enroll</button>
//       <button onClick={() => onAction("uploadMarks")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">Upload Marks</button>
//       <button onClick={() => onAction("viewStudents")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">View Students</button>
//       <button onClick={() => onAction("markspage")} className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md">View Result</button>
//     </div>
//   </div>
// );

// export default ViewClasses;

import React, { useEffect, useState } from "react";
import { Dialog, AppBar, Toolbar, IconButton, Typography, Slide } from "@mui/material";
import { IoMdClose } from "react-icons/io";
import { Activity, History, ChevronRight, BookOpen } from "lucide-react";

import UploadMarks from "../uploadMarks";
import ViewStudents from "../ViewStudents";
import MarksConversion from "../MarksConversion";
import UploadStudents from "../uploadStudents";
import { fetchDataFromApi } from "../../utils/api";   // ←←← ADD THIS IMPORT
import PreviousResults from "../PrevResults";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ViewClasses = () => {
  const [modal, setModal] = useState({ open: false, type: "", classId: null });
  const [groupedClasses, setGroupedClasses] = useState({});
  const [loading, setLoading] = useState(true);
  const [openSemester, setOpenSemester] = useState(null);

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const defaultHalf = currentMonth <= 6 ? "odd" : "even";

  const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

  const session = selectedHalf === "odd"
    ? `${currentYear}-01_${currentYear}-06`
    : `${currentYear}-07_${currentYear}-12`;

  const loadClasses = async () => {
    try {
      setLoading(true);
      const res = await fetchDataFromApi(`/api/faculty/view-classes?session=${encodeURIComponent(session)}`);
      if (res?.success) {
        const grouped = (res.data || []).reduce((acc, cls) => {
          const sem = cls.semester;
          const sec = cls.section?.toUpperCase() || "A";
          if (!acc[sem]) acc[sem] = {};
          if (!acc[sem][sec]) acc[sem][sec] = [];
          acc[sem][sec].push(cls);
          return acc;
        }, {});
        setGroupedClasses(grouped);
      }
    } catch (err) {
      console.error("Error loading classes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClasses();
    setOpenSemester(null);
  }, [session]);

  const openModal = (type, classId) => {
    setModal({ open: true, type, classId });
  };

  const closeModal = () => {
    setModal({ open: false, type: "", classId: null });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#1A1C1E] font-sans p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
          <div className="flex items-center gap-5">
            <div className="h-14 w-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Activity size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Active Courses</h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Academic Year {currentYear}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setModal({ open: true, type: "archive" })}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
            >
              <History size={16} /> Previous Records
            </button>

            <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
              <ToggleTab active={selectedHalf === "odd"} onClick={() => setSelectedHalf("odd")} label="Jan – Jun" />
              <ToggleTab active={selectedHalf === "even"} onClick={() => setSelectedHalf("even")} label="Jul – Dec" />
            </div>
          </div>
        </header>

        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Syncing active session...</div>
        ) : Object.keys(groupedClasses).length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-16 text-center text-slate-400 font-bold">
            No active classes found for this half.
          </div>
        ) : (
          <div className="space-y-4">
            {Object.keys(groupedClasses).sort().map((semester) => (
              <div key={semester} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden">
                <button 
                  onClick={() => setOpenSemester(openSemester === semester ? null : semester)}
                  className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
                      S{semester}
                    </div>
                    <span className="text-lg font-black text-slate-800">Semester {semester}</span>
                  </div>
                  <ChevronRight 
                    size={20} 
                    className={`text-slate-300 transition-transform ${openSemester === semester ? "rotate-90 text-blue-600" : ""}`} 
                  />
                </button>

                {openSemester === semester && (
                  <div className="p-6 bg-[#FCFDFF] border-t border-slate-50">
                    {Object.keys(groupedClasses[semester]).map((section) => (
                      <div key={section} className="mb-8 last:mb-0">
                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4 px-2">
                          Section {section}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {groupedClasses[semester][section].map((cls) => (
                            <ClassCard 
                              key={cls._id} 
                              cls={cls} 
                              onAction={openModal}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      <Dialog 
        fullScreen 
        open={modal.open} 
        TransitionComponent={Transition} 
        PaperProps={{ sx: { bgcolor: '#F8F9FB' } }}
      >
        <AppBar elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #E2E8F0' }}>
          <Toolbar className="max-w-7xl mx-auto w-full flex justify-between">
            <div className="flex items-center gap-2">
              <IconButton onClick={closeModal} sx={{ color: '#0f172a' }}>
                <IoMdClose />
              </IconButton>
              <Typography sx={{ color: '#0f172a', fontWeight: 900, textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
                {modal.type === "archive" ? "Historical Data Archive" : "Class Management"}
              </Typography>
            </div>
          </Toolbar>
        </AppBar>

        <div className="p-4 md:p-10 max-w-7xl mx-auto w-full">
          {modal.type === "archive" ? (
          <PreviousResults session={session} onClose={closeModal} />
          ) : modal.type === "uploadMarks" ? (
            <UploadMarks classId={modal.classId} session={session} />
          ) : modal.type === "viewStudents" || modal.type === "uploadStudents" ? (
            <StudentManagement classId={modal.classId} session={session} />
          ) : modal.type === "markspage" ? (
            <MarksConversion classId={modal.classId} session={session} />
          ) : null}
        </div>
      </Dialog>
    </div>
  );
};

/* Sub Components */
const ToggleTab = ({ active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
  >
    {label}
  </button>
);

const ClassCard = ({ cls, onAction }) => (
  <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all">
    <div className="flex justify-between mb-4">
      <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded tracking-tighter uppercase">
        {cls.subjectCode}
      </span>
      <button 
        onClick={() => onAction("view", cls._id)} 
        className="text-slate-300 hover:text-blue-600 transition-colors"
      >
        <BookOpen size={18} />
      </button>
    </div>
    <h3 className="text-lg font-black text-slate-800 leading-tight mb-6">{cls.subject}</h3>
    
    <div className="flex gap-2">
     
      <button 
        onClick={() => onAction("uploadMarks", cls._id)} 
        className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md"
      >
        Upload Marks
      </button>
      <button 
        onClick={() => onAction("viewStudents", cls._id)} 
        className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md"
      >
        View Students
      </button>
      <button 
        onClick={() => onAction("markspage", cls._id)} 
        className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[9px] font-black uppercase hover:bg-blue-600 transition-all shadow-md"
      >
        View Result
      </button>
    </div>
  </div>
);

// Combined Student Management Component
const StudentManagement = ({ classId, session }) => {
  const [hasStudents, setHasStudents] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkStudents = async () => {
      if (!classId) return;
      
      try {
        const res = await fetchDataFromApi(
          `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`
        );
        setHasStudents(res?.success && Array.isArray(res.data) && res.data.length > 0);
      } catch (err) {
        console.error(err);
        setHasStudents(false);
      } finally {
        setLoading(false);
      }
    };

    checkStudents();
  }, [classId, session]);

  if (loading) {
    return <div className="text-center py-20 text-slate-500">Checking student records...</div>;
  }

  return hasStudents ? (
    <ViewStudents classId={classId} session={session} />
  ) : (
    <UploadStudents classId={classId} session={session} />
  );
};

export default ViewClasses;