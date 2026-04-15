// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi } from "../../utils/api";
// import ExcelJS from "exceljs";
// import { saveAs } from "file-saver";
// import { 
//   ShieldCheck, 
//   Search, 
//   Download, 
//   Filter, 
//   ChevronRight, 
//   AlertCircle,
//   FileSpreadsheet,
//   XCircle
// } from "lucide-react";

// const LockedResults = () => {
//   // ================= STATES =================
//   const [sessionsList, setSessionsList] = useState([]); // Dynamic sessions from DB
//   const [selectedSession, setSelectedSession] = useState("");
  
//   const [classes, setClasses] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [filteredStudents, setFilteredStudents] = useState([]);
//   const [search, setSearch] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   // ================= LOAD SESSIONS =================
//   useEffect(() => {
//     const fetchSessions = async () => {
//       // Assuming you have an endpoint that returns all unique sessions found in assignments/results
//       const res = await fetchDataFromApi("/api/hod/results/sessions");
//       if (res?.success) {
//         setSessionsList(res.data); // e.g., ["2024-01_2024-06", "2024-07_2024-12"]
//         if (res.data.length > 0) setSelectedSession(res.data[0]);
//       }
//     };
//     fetchSessions();
//   }, []);

//   // ================= LOAD DATA =================
//   useEffect(() => {
//     if (selectedSession) loadResults();
//     setSelectedClass(null);
//     setFilteredStudents([]);
//   }, [selectedSession]);

//   const loadResults = async () => {
//     setIsLoading(true);
//     const res = await fetchDataFromApi(`/api/hod/view-locked-results`);

//     if (res?.success) {
//       const data = res.data || [];
//       const sessionFiltered = data.filter((s) => s.session === selectedSession);
//       setStudents(sessionFiltered);

//       const classMap = {};
//       sessionFiltered.forEach((s) => {
//         const key = `${s.semester}_${s.section}_${s.subject}_${s.facultyId?._id || "NA"}`;
//         if (!classMap[key]) {
//           classMap[key] = {
//             classId: s.classId,
//             semester: s.semester,
//             section: s.section,
//             subject: s.subject,
//             faculty: s.facultyId?.name,
//             facultyId: s.facultyId?._id,
//             isLocked: true,
//           };
//         }
//         if (!s.isLocked) classMap[key].isLocked = false;
//       });
//       setClasses(Object.values(classMap));
//     }
//     setIsLoading(false);
//   };

//   const handleView = (cls) => {
//     setSelectedClass(cls);
//     if (!cls.isLocked) {
//       setFilteredStudents([]);
//       return;
//     }
//     const result = students.filter(
//       (s) =>
//         s.semester === cls.semester &&
//         s.section === cls.section &&
//         s.subject === cls.subject &&
//         s.facultyId?._id === cls.facultyId
//     );
//     setFilteredStudents(result);
//   };

//   const downloadExcel = async (type = "all") => {
//     let dataToExport = filteredStudents;
//     if (type === "failed") {
//       dataToExport = filteredStudents.filter((s) =>
//         s.resultStatus?.toLowerCase().includes("fail")
//       );
//     }
//     if (dataToExport.length === 0) return alert("No data to export");

//     const workbook = new ExcelJS.Workbook();
//     const worksheet = workbook.addWorksheet("Results");

//     worksheet.columns = [
//       { header: "Roll No", key: "rollNo", width: 15 },
//       { header: "Name", key: "name", width: 25 },
//       { header: "Total", key: "total", width: 15 },
//       { header: "Result", key: "result", width: 15 },
//     ];

//     dataToExport.forEach((s) => {
//       worksheet.addRow({
//         rollNo: s.rollNo,
//         name: s.name,
//         total: s.total ?? "-",
//         result: s.resultStatus,
//       });
//     });

//     const buffer = await workbook.xlsx.writeBuffer();
//     saveAs(new Blob([buffer]), `${selectedClass.subject}_${selectedSession}.xlsx`);
//   };

//   const displayedStudents = filteredStudents.filter(
//     (s) =>
//       s.name.toLowerCase().includes(search.toLowerCase()) ||
//       s.rollNo.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex h-[calc(100vh-120px)] bg-white text-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-100">
      
//       {/* LEFT PANEL: Filters & Classes */}
//       <div className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/50">
//         <div className="p-6 border-b border-slate-100 bg-white">
//           <h2 className="text-lg font-black flex items-center gap-2 mb-4">
//             <Filter size={18} className="text-indigo-600" /> Filter Session
//           </h2>
          
//           <select
//             value={selectedSession}
//             onChange={(e) => setSelectedSession(e.target.value)}
//             className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20"
//           >
//             {sessionsList.length > 0 ? (
//               sessionsList.map((sess) => (
//                 <option key={sess} value={sess}>
//                   {sess.replace("_", " to ").replace("-01", " Jan").replace("-07", " Jul")}
//                 </option>
//               ))
//             ) : (
//               <option>No Sessions Found</option>
//             )}
//           </select>
//         </div>

//         <div className="flex-1 overflow-y-auto p-4 space-y-3">
//           <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-2">Classes in Session</p>
//           {isLoading ? (
//             <div className="py-10 text-center animate-pulse text-slate-400 font-bold">Loading...</div>
//           ) : classes.length === 0 ? (
//             <div className="py-10 text-center text-slate-300 text-xs italic">No classes found</div>
//           ) : (
//             classes.map((cls, i) => (
//               <button
//                 key={i}
//                 onClick={() => handleView(cls)}
//                 className={`w-full text-left p-4 rounded-2xl transition-all border ${
//                   selectedClass?.classId === cls.classId 
//                   ? "bg-white border-indigo-500 shadow-md translate-x-1" 
//                   : "bg-white/50 border-transparent hover:border-slate-200"
//                 }`}
//               >
//                 <div className="flex justify-between items-start mb-1">
//                   <span className="text-sm font-black text-slate-800 line-clamp-1">{cls.subject}</span>
//                   {cls.isLocked ? 
//                     <ShieldCheck size={14} className="text-emerald-500" /> : 
//                     <AlertCircle size={14} className="text-amber-500" />
//                   }
//                 </div>
//                 <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
//                   Sem {cls.semester} • Sec {cls.section}
//                 </div>
//                 <div className="mt-2 text-[11px] font-medium text-slate-500 italic">
//                   {cls.faculty}
//                 </div>
//               </button>
//             ))
//           )}
//         </div>
//       </div>

//       {/* RIGHT PANEL: Details & Students */}
//       <div className="flex-1 flex flex-col bg-white">
//         {!selectedClass ? (
//           <div className="flex-1 flex flex-col items-center justify-center text-slate-300">
//             <ShieldCheck size={60} strokeWidth={1} className="mb-4 opacity-20" />
//             <p className="font-bold text-sm">Select a class to view locked results</p>
//           </div>
//         ) : !selectedClass.isLocked ? (
//           <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
//             <div className="h-20 w-20 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 mb-6">
//               <AlertCircle size={40} />
//             </div>
//             <h2 className="text-2xl font-black text-slate-800 mb-2">Results Not Locked</h2>
//             <p className="text-slate-400 max-w-sm">The faculty ({selectedClass.faculty}) hasn't finalized the results for this session yet.</p>
//           </div>
//         ) : (
//           <>
//             {/* Header */}
//             <div className="p-8 border-b border-slate-50 flex justify-between items-center">
//               <div>
//                 <h2 className="text-2xl font-black text-slate-900 leading-tight">{selectedClass.subject}</h2>
//                 <div className="flex items-center gap-2 mt-1">
//                    <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Locked Record</span>
//                    <span className="text-slate-300">•</span>
//                    <span className="text-slate-400 text-xs font-bold">Sem {selectedClass.semester} Section {selectedClass.section}</span>
//                 </div>
//               </div>
              
//               <div className="flex gap-3">
//                 <button 
//                   onClick={() => downloadExcel("all")}
//                   className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-black hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
//                 >
//                   <FileSpreadsheet size={16} /> Export All
//                 </button>
//                 <button 
//                   onClick={() => downloadExcel("failed")}
//                   className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-red-500 rounded-xl text-xs font-black hover:bg-red-50 transition-all"
//                 >
//                   <XCircle size={16} /> Export Failures
//                 </button>
//               </div>
//             </div>

//             {/* Sub-Actions */}
//             <div className="px-8 py-4 bg-slate-50/50 flex items-center">
//                <div className="relative flex-1 max-w-md">
//                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
//                  <input
//                    type="text"
//                    placeholder="Search student by name or roll number..."
//                    value={search}
//                    onChange={(e) => setSearch(e.target.value)}
//                    className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
//                  />
//                </div>
//             </div>

//             {/* Table */}
//             <div className="flex-1 overflow-y-auto px-8 py-4">
//               <table className="w-full border-separate border-spacing-y-2">
//                 <thead>
//                   <tr className="text-left text-[10px] font-black uppercase text-slate-400 tracking-widest px-4">
//                     <th className="pb-4 pl-4">Roll Number</th>
//                     <th className="pb-4">Full Name</th>
//                     <th className="pb-4 text-center">Total Marks</th>
//                     <th className="pb-4 text-right pr-4">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedStudents.map((s) => (
//                     <tr key={s._id} className="bg-white border border-slate-100 group transition-all">
//                       <td className="py-4 pl-4 rounded-l-2xl border-y border-l border-slate-100 text-sm font-black text-slate-700">{s.rollNo}</td>
//                       <td className="py-4 border-y border-slate-100 text-sm font-bold text-slate-600">{s.name}</td>
//                       <td className="py-4 border-y border-slate-100 text-sm font-black text-center text-slate-800">{s.total ?? "-"}</td>
//                       <td className="py-4 pr-4 rounded-r-2xl border-y border-r border-slate-100 text-right">
//                         <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
//                           s.resultStatus === "Fail" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"
//                         }`}>
//                           {s.resultStatus}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//               {displayedStudents.length === 0 && (
//                 <div className="text-center py-20 text-slate-300 italic">No matching students found</div>
//               )}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LockedResults;

import React, { useEffect, useState } from "react";
import { fetchDataFromApi } from "../../utils/api";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import {
  ShieldCheck,
  Search,
  FileSpreadsheet,
  XCircle,
  AlertCircle,
  Filter,
} from "lucide-react";

const LockedResults = () => {
  // ================= STATES =================
  const [semesterType, setSemesterType] = useState("odd");
const [isClassLoading, setIsClassLoading] = useState(false);
  const [sessionsList, setSessionsList] = useState([]);
  const [currentSession, setCurrentSession] = useState("");

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedClass, setSelectedClass] = useState(null);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ================= LOAD DATA =================
  useEffect(() => {
    loadResults();
  }, []);

 const loadResults = async () => {
  try {
    setIsLoading(true);

    const res = await fetchDataFromApi(`/api/hod/view-locked-results`);

    if (res?.success) {
      const data = res.data || [];

      setStudents(data);

      const uniqueSessions = [...new Set(data.map((s) => s.session))].sort();
      setSessionsList(uniqueSessions);

      const latest = uniqueSessions[uniqueSessions.length - 1];
      setCurrentSession(latest || ""); // ✅ safe fallback

      const classMap = {};

      data.forEach((s) => {
        const key = `${s.semester}_${s.section}_${s.subject}_${s.facultyId?._id}_${s.session}`;

        if (!classMap[key]) {
          classMap[key] = {
            classId: s.classId,
            semester: s.semester,
            section: s.section,
            subject: s.subject,
            faculty: s.facultyId?.name,
            facultyId: s.facultyId?._id,
            session: s.session,
            lockStatus: s.isLocked ? "locked" : "pending",
          };
        }

        if (!s.isLocked) {
          classMap[key].lockStatus = "pending";
        }
      });

      setClasses(Object.values(classMap));
    }
  } catch (err) {
    console.error(err);
  } finally {
    setIsLoading(false); // ✅ always runs
  }
};

  // ================= FILTER CLASSES =================
  const filteredClasses = classes.filter((cls) => {
    if (semesterType === "odd") return cls.semester % 2 !== 0;
    return cls.semester % 2 === 0;
  });

  const previousSessions = sessionsList.filter(
    (s) => s !== currentSession
  );

  // ================= HANDLE VIEW =================
const handleView = (cls) => {
  setSelectedClass(cls);
  setIsClassLoading(true); // ✅ start loading

  setTimeout(() => {   // simulate processing delay (important for UX)
    
    if (cls.lockStatus !== "locked") {
      setFilteredStudents([]);
      setIsClassLoading(false);
      return;
    }

    const result = students.filter(
      (s) =>
        s.semester === cls.semester &&
        s.section === cls.section &&
        s.subject === cls.subject &&
        s.session === cls.session &&
        s.facultyId?._id === cls.facultyId
    );

    setFilteredStudents(result);
    setIsClassLoading(false); // ✅ stop loading

  }, 200); // small delay = smoother UX
};

  // ================= EXPORT =================
  const downloadExcel = async (type = "all") => {
    let dataToExport = filteredStudents;

    if (type === "failed") {
      dataToExport = filteredStudents.filter((s) =>
        s.resultStatus?.toLowerCase().includes("fail")
      );
    }

    if (dataToExport.length === 0) return alert("No data to export");

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Results");

    worksheet.columns = [
      { header: "Roll No", key: "rollNo", width: 15 },
      { header: "Name", key: "name", width: 25 },
      { header: "Total", key: "total", width: 15 },
      { header: "Result", key: "result", width: 15 },
    ];

    dataToExport.forEach((s) => {
      worksheet.addRow({
        rollNo: s.rollNo,
        name: s.name,
        total: s.total ?? "-",
        result: s.resultStatus,
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(
      new Blob([buffer]),
      `${selectedClass.subject}_${selectedClass.session}.xlsx`
    );
  };

  const displayedStudents = filteredStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  // ================= UI =================
  return (
    <div className="flex h-[calc(100vh-120px)] bg-white rounded-3xl overflow-hidden shadow-xl">

      {/* LEFT PANEL */}
      <div className="w-80 border-r flex flex-col bg-slate-50">

        {/* FILTER */}
        <div className="p-6 border-b bg-white">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
            <Filter size={16} /> Filters
          </h2>

          {/* EVEN / ODD */}
          <div className="flex gap-2">
            <button
              onClick={() => setSemesterType("odd")}
              className={`flex-1 py-2 rounded-lg text-xs font-bold ${
                semesterType === "odd"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              Odd
            </button>

            <button
              onClick={() => setSemesterType("even")}
              className={`flex-1 py-2 rounded-lg text-xs font-bold ${
                semesterType === "even"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              Even
            </button>
          </div>
        </div>

        {/* CLASS LIST */}
     <div className="flex-1 overflow-y-auto p-4">

  {isLoading ? (
    // ✅ LOADING
    <div className="space-y-3 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 bg-slate-200 rounded-lg"></div>
      ))}
    </div>

  ) : sessionsList.length === 0 ? (
    // ✅ NO SESSIONS AT ALL
    <div className="flex flex-col items-center justify-center h-full text-slate-300">
      <AlertCircle size={30} className="mb-2 opacity-50" />
     <p className="text-xs font-bold text-slate-500 mb-2 tracking-wide">No sessions available</p>
    </div>

  ) : (
    <>
      {/* ✅ CURRENT SESSION ALWAYS VISIBLE */}
    <p className="text-xs font-bold inline rounded-md  mb-4 px-2 py-1 bg-[#7f67c7] text-white tracking-wide">     Current Session
      </p>

      {filteredClasses
        .filter((c) => c.session === currentSession)
        .length === 0 ? (
        
        // 🔥 SHOW MESSAGE INSIDE CURRENT SESSION
<p className="text-xs font-bold text-slate-500 m-2 ml-5 tracking-wide">
          No classes in current session
        </p>

      ) : (
        filteredClasses
          .filter((c) => c.session === currentSession)
          .map((cls, i) => (
            <ClassCard
              key={i}
              cls={cls}
              onClick={handleView}
              selectedClass={selectedClass}
            />
          ))
      )}

      {/* ✅ PREVIOUS SESSIONS */}
      {previousSessions.length > 0 && (
        <>
         <p className="text-xs font-bold inline rounded-md px-2 py-1 bg-[#7f67c7] text-white mb-8 tracking-wide">      
     Previous Sessions
          </p>

          {previousSessions.map((sess) => {
            const sessClasses = filteredClasses.filter(
              (c) => c.session === sess && c.lockStatus === "locked"
            );

            if (sessClasses.length === 0) return null;

            return (
              <div key={sess}>
               <p className="text-xs font-bold text-slate-500 pl-3 m-2 tracking-wide">{sess}</p>

                {sessClasses.map((cls, i) => (
                  <ClassCard
                    key={i}
                    cls={cls}
                    onClick={handleView}
                    selectedClass={selectedClass}
                  />
                ))}
              </div>
            );
          })}
        </>
      )}
    </>
  )}

</div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex flex-col">

        {!selectedClass ? (
          <div className="flex-1 flex items-center justify-center text-slate-300">
            Select a class
          </div>
        ) : selectedClass.lockStatus !== "locked" ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <AlertCircle size={40} />
            <p>Results not locked</p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="p-6 border-b flex justify-between">
              <div>
                <h2 className="text-xl font-bold">{selectedClass.subject}</h2>
                <p className="text-sm text-slate-400">
                  Sem {selectedClass.semester} • Sec {selectedClass.section}
                </p>
              </div>

              <div className="flex gap-2">
                <button className="bg-green-600 text-white rounded-md py-3 px-3" onClick={() => downloadExcel("all")}>
                  <>  Download All Result </>
                </button>
                <button className="bg-red-600 text-white rounded-md py-3 px-3" onClick={() => downloadExcel("failed")}>
                 <>  Download Failed </>
                </button>
              </div>
            </div>

            {/* SEARCH */}
            <div className="p-4">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border px-3 py-2 w-full rounded-lg"
              />
            </div>

            {/* TABLE */}
       <div className="max-h-[400px] overflow-y-auto relative">

  {isClassLoading ? (
    <div className="flex items-center justify-center h-[200px]">
      <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  ) : (
    <>
      <table className="w-full border-collapse">
        <thead className="sticky top-0 bg-indigo-700 text-white z-10">
          <tr className="text-left text-[10px] font-bold uppercase tracking-widest">
            <th className="py-3 pl-3">Roll No</th>
            <th className="py-3">Name</th>
            <th className="py-3">Internal</th>
            <th className="py-3">External</th>
            <th className="py-3 text-center">Total</th>
            <th className="py-3 text-right pr-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {displayedStudents.map((s) => (
            <tr key={s._id} className="bg-white border border-slate-100">
              <td className="py-3 pl-3 text-sm font-bold">{s.rollNo}</td>
              <td className="py-3 text-sm">{s.name}</td>
              <td className="py-3">{s.collegeInternal ?? "-"}</td>
              <td className="py-3">{s.collegeExternal ?? "-"}</td>
              <td className="py-3 text-center font-bold">{s.total ?? "-"}</td>
              <td className="py-3 pr-3 text-right">
                {s.resultStatus}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {displayedStudents.length === 0 && (
        <div className="text-center py-10 text-slate-300 italic">
          No students found
        </div>
      )}
    </>
  )}

</div>
          </>
        )}
      </div>
    </div>
  );
};

// ================= REUSABLE CARD =================
const ClassCard = ({ cls, onClick, selectedClass }) => {
  return (
    <div
      onClick={() => onClick(cls)}
      className={`p-3 mb-2 rounded-lg cursor-pointer border ${
        selectedClass?.classId === cls.classId
          ? "bg-white border-indigo-500"
          : "bg-white"
      }`}
    >
      <div className="flex justify-between">
        <span className="font-bold text-sm">{cls.subject}</span>

        {cls.lockStatus === "locked" ? (
       <ShieldCheck size={14} className="text-green-500" />
        ) : (
          <AlertCircle size={14} className="text-yellow-500" />
        )}
      </div>

      <div className="text-xs text-slate-400">
        Sem {cls.semester} • Sec {cls.section}
      </div>
    </div>
  );
};

export default LockedResults;