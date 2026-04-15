
// // import React, { useEffect, useState, useContext } from "react";
// // import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api.js";
// // import { MyContext } from "../../App.jsx";

// // const ViewLockedResults = () => {
// //   const context = useContext(MyContext);

// //   const [classes, setClasses] = useState([]);
// //   const [selectedClass, setSelectedClass] = useState("");
// //   const [students, setStudents] = useState([]);
// //   const [loading, setLoading] = useState(false);

// //   // ---------------- SESSION ----------------
// //   const currentYear = new Date().getFullYear();
// //   const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

// //   const [selectedYear, setSelectedYear] = useState(currentYear);
// //   const [selectedHalf, setSelectedHalf] = useState("odd");

// //   const session =
// //     selectedHalf === "odd"
// //       ? `${selectedYear}-01_${selectedYear}-06`
// //       : `${selectedYear}-07_${selectedYear}-12`;

// //   // ---------------- LOAD CLASSES ----------------
// //   const loadClasses = async () => {
// //     try {
// //       const res = await fetchDataFromApi(
// //         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
// //       );

// //       if (res?.success) {
// //         setClasses(res.data || []);
// //       } else {
// //         context.openAlertBox("error", "Failed to load classes");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       context.openAlertBox("error", "Error loading classes");
// //     }
// //   };

// //   useEffect(() => {
// //     loadClasses();
// //     setSelectedClass("");
// //     setStudents([]);
// //   }, [session]);

// //   // ---------------- LOAD RESULTS ----------------
// //   const loadResults = async (classId) => {
// //     if (!classId) return;

// //     try {
// //       setLoading(true);

// //       const res = await fetchDataFromApi(
// //         `/api/faculty/results/previous?classId=${classId}&session=${encodeURIComponent(session)}`
// //       );

// //       if (res?.success) {
// //         setStudents(res.data || []);
// //       } else {
// //         setStudents([]);
// //       }

// //     } catch (err) {
// //       console.error(err);
// //       context.openAlertBox("error", "Error loading results");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ---------------- DOWNLOAD ALL RESULTS ----------------
// //   const downloadExcel = () => {
// //     if (!selectedClass) {
// //       context.openAlertBox("error", "Select class first");
// //       return;
// //     }

// //     downloadFileFromApi(
// //       `/api/faculty/results/export?classId=${selectedClass}&session=${encodeURIComponent(session)}`
// //     );
// //   };

// //   // ---------------- DOWNLOAD FAILED STUDENTS ----------------
// //   const downloadFailedStudents = () => {
// //     if (!selectedClass) {
// //       context.openAlertBox("error", "Select class first");
// //       return;
// //     }

// //     downloadFileFromApi(
// //       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`
// //     );
// //   };

// //   // ---------------- STATS ----------------
// //   const totalStudents = students.length;
// //   const passCount = students.filter((s) => s.resultStatus === "PASS").length;
// //   const failCount = students.filter((s) =>
// //     ["FAIL", "ABSENT"].includes(s.resultStatus)
// //   ).length;

// //   // ---------------- UI ----------------
// //   return (
// //     <div className="p-6 space-y-6">

// //       {/* HEADER */}
// //       <div className="flex flex-wrap justify-between items-center gap-3">
// //         <h1 className="text-2xl font-bold">📊 Locked Results</h1>

// //         <div className="flex gap-3">
// //           <button
// //             onClick={downloadExcel}
// //             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
// //           >
// //             Download All Results
// //           </button>

// //           <button
// //             onClick={downloadFailedStudents}
// //             className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
// //           >
// //             Failed Students
// //           </button>
// //         </div>
// //       </div>

// //       {/* SESSION + CLASS */}
// //       <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow">

// //         <select
// //           value={selectedYear}
// //           onChange={(e) => setSelectedYear(Number(e.target.value))}
// //           className="border px-3 py-2 rounded"
// //         >
// //           {years.map((yr) => (
// //             <option key={yr} value={yr}>{yr}</option>
// //           ))}
// //         </select>

// //         <select
// //           value={selectedHalf}
// //           onChange={(e) => setSelectedHalf(e.target.value)}
// //           className="border px-3 py-2 rounded"
// //         >
// //           <option value="odd">Jan–Jun</option>
// //           <option value="even">Jul–Dec</option>
// //         </select>

// //         <select
// //           value={selectedClass}
// //           onChange={(e) => {
// //             const id = e.target.value;
// //             setSelectedClass(id);
// //             loadResults(id);
// //           }}
// //           className="border px-3 py-2 rounded flex-1"
// //         >
// //           <option value="">Select class</option>
// //           {classes.map((c) => (
// //             <option key={c._id} value={c._id}>
// //               {c.subject} | Sem {c.semester} | Sec {c.section}
// //             </option>
// //           ))}
// //         </select>

// //       </div>

// //       {/* STATS */}
// //       {students.length > 0 && (
// //         <div className="grid grid-cols-3 gap-4">
// //           <div className="bg-blue-100 p-4 rounded-xl text-center">
// //             <h2 className="text-xl font-bold">{totalStudents}</h2>
// //             <p>Total Students</p>
// //           </div>

// //           <div className="bg-green-100 p-4 rounded-xl text-center">
// //             <h2 className="text-xl font-bold">{passCount}</h2>
// //             <p>Passed</p>
// //           </div>

// //           <div className="bg-red-100 p-4 rounded-xl text-center">
// //             <h2 className="text-xl font-bold">{failCount}</h2>
// //             <p>Failed</p>
// //           </div>
// //         </div>
// //       )}

// //       {/* TABLE */}
// //       {loading ? (
// //         <div className="text-center p-10 text-lg font-medium">
// //           Loading results...
// //         </div>
// //       ) : students.length === 0 ? (
// //         <div className="text-center p-10 text-gray-500">
// //           No results found for selected session
// //         </div>
// //       ) : (
// //         <div className="overflow-x-auto border rounded-xl shadow">
// //           <table className="min-w-full text-sm">

// //             <thead className="bg-gray-100 sticky top-0">
// //               <tr>
// //                 <th className="px-4 py-3 text-left">Roll No</th>
// //                 <th>Name</th>
// //                 <th>Internal</th>
// //                 <th>NPTEL External</th>
// //                 <th>College External</th>
// //                 <th>Total</th>
// //                 <th>Status</th>
// //                 <th>Certified</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {students.map((s) => (
// //                 <tr key={s.rollNo} className="hover:bg-gray-50">

// //                   <td className="px-4 py-3 font-medium">{s.rollNo}</td>
// //                   <td>{s.name}</td>

// //                   <td className="text-center">{s.nptelInternal ?? "-"}</td>

// //                   <td className="text-center">
// //                     {s.nptelExternalAbsent ? "AB" : s.nptelExternal ?? "-"}
// //                   </td>

// //                   <td className="text-center">
// //                     {s.collegeExternalAbsent ? "AB" : s.collegeExternal ?? "-"}
// //                   </td>

// //                   <td className="text-center font-semibold">
// //                     {s.total ?? "-"}
// //                   </td>

// //                   <td className="text-center">
// //                     <span
// //                       className={`px-2 py-1 rounded text-xs font-semibold ${
// //                         s.resultStatus === "PASS"
// //                           ? "bg-green-200 text-green-800"
// //                           : "bg-red-200 text-red-800"
// //                       }`}
// //                     >
// //                       {s.resultStatus}
// //                     </span>
// //                   </td>

// //                   <td className="text-center">
// //                     {s.isCertified ? (
// //                       <span className="text-green-600 font-semibold">Yes</span>
// //                     ) : (
// //                       <span className="text-gray-400">No</span>
// //                     )}
// //                   </td>

// //                 </tr>
// //               ))}
// //             </tbody>

// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ViewLockedResults;
// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api.js";
// import { MyContext } from "../../App.jsx";

// const ViewLockedResults = () => {
//   const context = useContext(MyContext);

//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ---------------- SESSION ----------------
//   const currentYear = new Date().getFullYear();
//   const currentMonth = new Date().getMonth() + 1;

//   // ✅ dynamic year range (past 5 + current + next)
//   const years = Array.from({ length: 7 }, (_, i) => currentYear - 5 + i);

//   // ✅ auto detect session
//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";

//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

//   // ✅ clean session generator
//   const getSession = (year, half) => {
//     return half === "odd"
//       ? `${year}-01_${year}-06`
//       : `${year}-07_${year}-12`;
//   };

//   const session = getSession(selectedYear, selectedHalf);

//   // ---------------- LOAD CLASSES ----------------
//   const loadClasses = async () => {
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setClasses(res.data || []);
//       } else {
//         context.openAlertBox("error", "Failed to load classes");
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading classes");
//     }
//   };

//   useEffect(() => {
//     loadClasses();
//     setSelectedClass("");
//     setStudents([]);
//   }, [session]);

//   // ---------------- LOAD RESULTS ----------------
//   const loadResults = async (classId) => {
//     if (!classId) return;

//     try {
//       setLoading(true);

//       const res = await fetchDataFromApi(
//         `/api/faculty/results/previous?classId=${classId}&session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setStudents(res.data || []);
//       } else {
//         setStudents([]);
//       }

//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading results");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- DOWNLOAD ALL RESULTS ----------------
//   const downloadExcel = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/results/export?classId=${selectedClass}&session=${encodeURIComponent(session)}`
//     );
//   };

//   // ---------------- DOWNLOAD FAILED STUDENTS ----------------
//   const downloadFailedStudents = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`
//     );
//   };

//   // ---------------- STATS ----------------
//   const totalStudents = students.length;
//   const passCount = students.filter((s) => s.resultStatus === "PASS").length;
//   const failCount = students.filter((s) =>
//     ["FAIL", "ABSENT"].includes(s.resultStatus)
//   ).length;

//   // ---------------- UI ----------------
//   return (
//     <div className="p-6 space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-wrap justify-between items-center gap-3">
//         <h1 className="text-2xl font-bold">📊 Locked Results</h1>

//         <div className="flex gap-3">
//           <button
//             onClick={downloadExcel}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             Download All Results
//           </button>

//           <button
//             onClick={downloadFailedStudents}
//             className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
//           >
//             Failed Students
//           </button>
//         </div>
//       </div>

//       {/* SESSION + CLASS */}
//       <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow">

//         <select
//           value={selectedYear}
//           onChange={(e) => setSelectedYear(Number(e.target.value))}
//           className="border px-3 py-2 rounded"
//         >
//           {years.map((yr) => (
//             <option key={yr} value={yr}>{yr}</option>
//           ))}
//         </select>

//         <select
//           value={selectedHalf}
//           onChange={(e) => setSelectedHalf(e.target.value)}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="odd">Jan–Jun</option>
//           <option value="even">Jul–Dec</option>
//         </select>

//         <select
//           value={selectedClass}
//           onChange={(e) => {
//             const id = e.target.value;
//             setSelectedClass(id);
//             loadResults(id);
//           }}
//           className="border px-3 py-2 rounded flex-1"
//         >
//           <option value="">Select class</option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.subject} | Sem {c.semester} | Sec {c.section}
//             </option>
//           ))}
//         </select>

//       </div>

//       {/* STATS */}
//       {students.length > 0 && (
//         <div className="grid grid-cols-3 gap-4">
//           <div className="bg-blue-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{totalStudents}</h2>
//             <p>Total Students</p>
//           </div>

//           <div className="bg-green-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{passCount}</h2>
//             <p>Passed</p>
//           </div>

//           <div className="bg-red-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{failCount}</h2>
//             <p>Failed</p>
//           </div>
//         </div>
//       )}

//       {/* TABLE */}
//       {loading ? (
//         <div className="text-center p-10 text-lg font-medium">
//           Loading results...
//         </div>
//       ) : students.length === 0 ? (
//         <div className="text-center p-10 text-gray-500">
//           No results found for selected session
//         </div>
//       ) : (
//         <div className="overflow-x-auto border rounded-xl shadow">
//           <table className="min-w-full text-sm">

//             <thead className="bg-gray-100 sticky top-0">
//               <tr>
//                 <th className="px-4 py-3 text-left">Roll No</th>
//                 <th>Name</th>
//                 <th>Internal</th>
//                 <th>NPTEL External</th>
//                 <th>College External</th>
//                 <th>Total</th>
//                 <th>Status</th>
//                 <th>Certified</th>
//               </tr>
//             </thead>

//             <tbody>
//               {students.map((s) => (
//                 <tr key={s._id} className="hover:bg-gray-50">

//                   <td className="px-4 py-3 font-medium">{s.rollNo}</td>
//                   <td>{s.name}</td>

//                   <td className="text-center">{s.nptelInternal ?? "-"}</td>

//                   <td className="text-center">
//                     {s.nptelExternalAbsent ? "AB" : s.nptelExternal ?? "-"}
//                   </td>

//                   <td className="text-center">
//                     {s.collegeExternalAbsent ? "AB" : s.collegeExternal ?? "-"}
//                   </td>

//                   <td className="text-center font-semibold">
//                     {s.total ?? "-"}
//                   </td>

//                   <td className="text-center">
//                     <span
//                       className={`px-2 py-1 rounded text-xs font-semibold ${
//                         s.resultStatus === "PASS"
//                           ? "bg-green-200 text-green-800"
//                           : "bg-red-200 text-red-800"
//                       }`}
//                     >
//                       {s.resultStatus}
//                     </span>
//                   </td>

//                   <td className="text-center">
//                     {s.isCertified ? (
//                       <span className="text-green-600 font-semibold">Yes</span>
//                     ) : (
//                       <span className="text-gray-400">No</span>
//                     )}
//                   </td>

//                 </tr>
//               ))}
//             </tbody>

//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ViewLockedResults;

import React, { useEffect, useState } from "react";
import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api";

const PreviousResults = ({ session, onClose }) => {
  const [groupedData, setGroupedData] = useState({});
  const [selectedClass, setSelectedClass] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetchDataFromApi(
          `/api/faculty/previous-results?session=${encodeURIComponent(session)}`
        );

        if (res?.success) {
          const grouped = (res.data || []).reduce((acc, item) => {
            const key = `${item.classId}_${item.section}`;

            if (!acc[key]) {
             acc[key] = {
  classId: item.classId,
  subject: item.subject || "Unknown",
  semester: item.semester || "-",
  section: item.section || "A",
  session: item.session,   // ✅ ADD THIS
  students: []
};
            }

            acc[key].students.push(item);
            return acc;
          }, {});

          setGroupedData(grouped);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [session]);

  // ✅ Download function
  const downloadResults = () => {
    if (!selectedClass) return;

    downloadFileFromApi(
      `/api/faculty/export-previous-results?classId=${selectedClass.classId}&session=${encodeURIComponent(session)}`,
      `results_${selectedClass.subject}_sec${selectedClass.section}.xlsx`
    );
  };

  // ✅ Loading
  if (loading) {
    return <div className="text-center py-10">Loading previous results...</div>;
  }

  // ✅ No data
  if (Object.keys(groupedData).length === 0) {
    return <div className="text-center py-10">No previous records found</div>;
  }

  // ✅ CLASS LIST VIEW
  if (!selectedClass) {
    return (
      <div>
        <h2 className="text-xl font-bold mb-6">Locked Classes</h2>

        {Object.values(groupedData).map((cls) => (
          <div
            key={`${cls.classId}_${cls.section}`}
            onClick={() => setSelectedClass(cls)}
            className="p-4 border rounded-xl mb-3 cursor-pointer hover:bg-gray-50"
          >
            <h3 className="font-bold">
              {cls.subject} (Sec {cls.section})
            </h3>
            <p className="text-sm text-gray-500">
              Semester {cls.semester} • {cls.students.length} Students
            </p>
          </div>
        ))}
      </div>
    );
  }
<div className="mb-4 flex justify-between items-center">
  <button
    onClick={onClose}
    className="text-blue-600 font-medium"
  >
    ← Back
  </button>

  <h2 className="text-lg font-bold">Previous Results</h2>
</div>
  // ✅ STUDENT VIEW
  return (
    <div className="py-8">
      {/* 🔙 Back Button */}
      <button
        onClick={() => setSelectedClass(null)}
        className="mb-4 text-white block px-2 py-2 bg-indigo-950 font-medium"
      >
         Back to Classes
      </button>

      {/* 📌 Header */}
      <h2 className="text-xl inline mr-8 font-bold mb-4">
        {selectedClass.subject} (Sem {selectedClass.semester} - Sec {selectedClass.section}) 
      </h2>
      <h2 className="text-xl  mr-8 font-bold mb-4">
       Session {selectedClass.session}   </h2>

    
      <button
        onClick={downloadResults}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Download Results
      </button>

      {/* 📊 Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Roll</th>
              <th className="p-2">Name</th>
              <th className="p-2">Internal (Converted)</th>
              <th className="p-2">External (Converted)</th>
              <th className="p-2">Total</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {selectedClass.students.map((s) => {
              // ✅ Converted values (safe fallback)
              const internal = s.collegeInternal ?? "-";
              const external = s.collegeExternal ?? "-";
              const total = s.total ?? "-";

              return (
                <tr key={s._id} className="text-center border-t">
                  <td>{s.rollNo}</td>
                  <td>{s.name}</td>
                  <td>{internal}</td>
                  <td>{external}</td>
                  <td>{total}</td>
                  <td>{s.resultStatus}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PreviousResults;
// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api.js";
// import { MyContext } from "../../App.jsx";

// const ViewLockedResults = () => {
//   const context = useContext(MyContext);

//   const [sessions, setSessions] = useState([]);
//   const [selectedSession, setSelectedSession] = useState("");

//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");

//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ---------------- LOAD SESSIONS ----------------
//   const loadSessions = async () => {
//     try {
//       const res = await fetchDataFromApi("/api/faculty/sessions");

//       if (res?.success) {
//         setSessions(res.data || []);

//         // auto select latest session
//         if (res.data?.length > 0) {
//           setSelectedSession(res.data[0]);
//         }
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading sessions");
//     }
//   };

//   // ---------------- LOAD CLASSES ----------------
//   const loadClasses = async (session) => {
//     if (!session) return;

//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setClasses(res.data || []);
//       } else {
//         setClasses([]);
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading classes");
//     }
//   };

//   // ---------------- LOAD RESULTS ----------------
//   const loadResults = async (classId) => {
//     if (!classId || !selectedSession) return;

//     try {
//       setLoading(true);

//       const res = await fetchDataFromApi(
//         `/api/faculty/results/previous?classId=${classId}&session=${encodeURIComponent(selectedSession)}`
//       );

//       if (res?.success) {
//         setStudents(res.data || []);
//       } else {
//         setStudents([]);
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading results");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- DOWNLOAD ----------------
//   const downloadExcel = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/results/export?classId=${selectedClass}&session=${encodeURIComponent(selectedSession)}`
//     );
//   };

//   const downloadFailedStudents = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(selectedSession)}`
//     );
//   };

//   // ---------------- EFFECTS ----------------
//   useEffect(() => {
//     loadSessions();
//   }, []);

//   useEffect(() => {
//     if (selectedSession) {
//       loadClasses(selectedSession);
//       setSelectedClass("");
//       setStudents([]);
//     }
//   }, [selectedSession]);

//   // ---------------- STATS ----------------
//   const totalStudents = students.length;
//   const passCount = students.filter((s) => s.resultStatus === "PASS").length;
//   const failCount = students.filter((s) =>
//     ["FAIL", "ABSENT"].includes(s.resultStatus)
//   ).length;

//   // ---------------- UI ----------------
//   return (
//     <div className="p-6 space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold">📊 Locked Results</h1>

//         <div className="flex gap-3">
//           <button
//             onClick={downloadExcel}
//             className="bg-blue-600 text-white px-4 py-2 rounded"
//           >
//             Download All
//           </button>

//           <button
//             onClick={downloadFailedStudents}
//             className="bg-red-600 text-white px-4 py-2 rounded"
//           >
//             Failed
//           </button>
//         </div>
//       </div>

//       {/* SESSION + CLASS */}
//       <div className="flex gap-4 bg-white p-4 rounded shadow">

//         {/* SESSION DROPDOWN */}
//         <select
//           value={selectedSession}
//           onChange={(e) => setSelectedSession(e.target.value)}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="">Select session</option>
//           {sessions.map((s, i) => (
//             <option key={i} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>

//         {/* CLASS */}
//         <select
//           value={selectedClass}
//           onChange={(e) => {
//             const id = e.target.value;
//             setSelectedClass(id);
//             loadResults(id);
//           }}
//           className="border px-3 py-2 rounded flex-1"
//         >
//           <option value="">Select class</option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.subject} | Sem {c.semester} | Sec {c.section}
//             </option>
//           ))}
//         </select>

//       </div>

//       {/* STATS */}
//       {students.length > 0 && (
//         <div className="grid grid-cols-3 gap-4">
//           <div className="bg-blue-100 p-4 rounded text-center">
//             <h2>{totalStudents}</h2>
//             <p>Total</p>
//           </div>
//           <div className="bg-green-100 p-4 rounded text-center">
//             <h2>{passCount}</h2>
//             <p>Pass</p>
//           </div>
//           <div className="bg-red-100 p-4 rounded text-center">
//             <h2>{failCount}</h2>
//             <p>Fail</p>
//           </div>
//         </div>
//       )}

//       {/* TABLE */}
//       {loading ? (
//         <p>Loading...</p>
//       ) : students.length === 0 ? (
//         <p>No results found</p>
//       ) : (
//         <table className="w-full border">
//           <thead>
//             <tr>
//               <th>Roll</th>
//               <th>Name</th>
//               <th>Total</th>
//               <th>Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.map((s) => (
//               <tr key={s._id}>
//                 <td>{s.rollNo}</td>
//                 <td>{s.name}</td>
//                 <td>{s.total}</td>
//                 <td>{s.resultStatus}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default ViewLockedResults;

// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api.js";
// import { MyContext } from "../../App.jsx";

// const ViewLockedResults = () => {
//   const context = useContext(MyContext);

//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ---------------- SESSION ----------------
//   const currentYear = new Date().getFullYear();
//   const currentMonth = new Date().getMonth() + 1;

//   // ✅ SYSTEM START (FIRST YEAR YOUR APP RUNS)
//   const startYear = 2026;

//   // ✅ FUTURE BUFFER (ALLOW LOCKING FUTURE SESSIONS)
//   const futureYears = 5;

//   // ✅ FULL DYNAMIC YEARS (NEVER LOSE OLD YEARS)
//   const years = Array.from(
//     { length: currentYear - startYear + futureYears + 1 },
//     (_, i) => startYear + i
//   );

//   // ✅ AUTO DETECT CURRENT SESSION
//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";

//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

//   // ✅ SESSION GENERATOR
//   const getSession = (year, half) => {
//     return half === "odd"
//       ? `${year}-01_${year}-06`
//       : `${year}-07_${year}-12`;
//   };

//   const session = getSession(selectedYear, selectedHalf);

//   // ---------------- LOAD CLASSES ----------------
//   const loadClasses = async () => {
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setClasses(res.data || []);
//       } else {
//         context.openAlertBox("error", "Failed to load classes");
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading classes");
//     }
//   };

//   useEffect(() => {
//     loadClasses();
//     setSelectedClass("");
//     setStudents([]);
//   }, [session]);

//   // ---------------- LOAD RESULTS ----------------
//   const loadResults = async (classId) => {
//     if (!classId) return;

//     try {
//       setLoading(true);

//       const res = await fetchDataFromApi(
//         `/api/faculty/results/previous?classId=${classId}&session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setStudents(res.data || []);
//       } else {
//         setStudents([]);
//       }

//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Error loading results");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- DOWNLOAD ALL RESULTS ----------------
//   const downloadExcel = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/results/export?classId=${selectedClass}&session=${encodeURIComponent(session)}`
//     );
//   };

//   // ---------------- DOWNLOAD FAILED ----------------
//   const downloadFailedStudents = () => {
//     if (!selectedClass) {
//       context.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`
//     );
//   };

//   // ---------------- STATS ----------------
//   const totalStudents = students.length;
//   const passCount = students.filter((s) => s.resultStatus === "PASS").length;
//   const failCount = students.filter((s) =>
//     ["FAIL", "ABSENT"].includes(s.resultStatus)
//   ).length;

//   // ---------------- UI ----------------
//   return (
//     <div className="p-6 space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-wrap justify-between items-center gap-3">
//         <h1 className="text-2xl font-bold">📊 Locked Results</h1>

//         <div className="flex gap-3">
//           <button
//             onClick={downloadExcel}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             Download All Results
//           </button>

//           <button
//             onClick={downloadFailedStudents}
//             className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
//           >
//             Failed Students
//           </button>
//         </div>
//       </div>

//       {/* SESSION + CLASS */}
//       <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow">

//         <select
//           value={selectedYear}
//           onChange={(e) => setSelectedYear(Number(e.target.value))}
//           className="border px-3 py-2 rounded"
//         >
//           {years.map((yr) => (
//             <option key={yr} value={yr}>{yr}</option>
//           ))}
//         </select>

//         <select
//           value={selectedHalf}
//           onChange={(e) => setSelectedHalf(e.target.value)}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="odd">Jan–Jun</option>
//           <option value="even">Jul–Dec</option>
//         </select>

//         <select
//           value={selectedClass}
//           onChange={(e) => {
//             const id = e.target.value;
//             setSelectedClass(id);
//             loadResults(id);
//           }}
//           className="border px-3 py-2 rounded flex-1"
//         >
//           <option value="">Select class</option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.subject} | Sem {c.semester} | Sec {c.section}
//             </option>
//           ))}
//         </select>

//       </div>

//       {/* STATS */}
//       {students.length > 0 && (
//         <div className="grid grid-cols-3 gap-4">
//           <div className="bg-blue-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{totalStudents}</h2>
//             <p>Total Students</p>
//           </div>

//           <div className="bg-green-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{passCount}</h2>
//             <p>Passed</p>
//           </div>

//           <div className="bg-red-100 p-4 rounded-xl text-center">
//             <h2 className="text-xl font-bold">{failCount}</h2>
//             <p>Failed</p>
//           </div>
//         </div>
//       )}

//       {/* TABLE */}
//       {loading ? (
//         <div className="text-center p-10 text-lg font-medium">
//           Loading results...
//         </div>
//       ) : students.length === 0 ? (
//         <div className="text-center p-10 text-gray-500">
//           No results found for selected session
//         </div>
//       ) : (
//         <div className="overflow-x-auto border rounded-xl shadow">
//           <table className="min-w-full text-sm">

//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-4 py-3 text-left">Roll No</th>
//                 <th>Name</th>
//                 <th>Internal</th>
//                 <th>NPTEL External</th>
//                 <th>College External</th>
//                 <th>Total</th>
//                 <th>Status</th>
//                 <th>Certified</th>
//               </tr>
//             </thead>

//             <tbody>
//               {students.map((s) => (
//                 <tr key={s._id} className="hover:bg-gray-50">
//                   <td className="px-4 py-3">{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td className="text-center">{s.nptelInternal ?? "-"}</td>
//                   <td className="text-center">{s.nptelExternal ?? "-"}</td>
//                   <td className="text-center">{s.collegeExternal ?? "-"}</td>
//                   <td className="text-center">{s.total ?? "-"}</td>
//                   <td className="text-center">{s.resultStatus}</td>
//                   <td className="text-center">{s.isCertified ? "Yes" : "No"}</td>
//                 </tr>
//               ))}
//             </tbody>

//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ViewLockedResults;