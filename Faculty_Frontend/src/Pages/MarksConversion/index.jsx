// import React, { useContext, useEffect, useState } from "react";
// import { fetchDataFromApi, postData, downloadFileFromApi } from "../../utils/api";
// import { MyContext } from "../../App";

// const MarksConversion = ({ classId: propClassId, session: propSession }) => {
//   const [selectedClass, setSelectedClass] = useState(propClassId || "");

//   useEffect(() => {
//     if (propClassId) {
//       setSelectedClass(propClassId);
//       loadStudents(propClassId);
//     } else {
//       loadClasses();
//     }
//   }, [propClassId]);
//   const [classes, setClasses] = useState([]);
//   const [students, setStudents] = useState([]);
//   // const [selectedClass, setSelectedClass] = useState("");
//   const context = useContext(MyContext);

//   // ---------------- SESSION ----------------
//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState("odd");

//   const session =
//     selectedHalf === "odd"
//       ? `${selectedYear}-01_${selectedYear}-06`
//       : `${selectedYear}-07_${selectedYear}-12`;

//   // ---------------- LOAD CLASSES ----------------
//   const loadClasses = async () => {
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );
//       if (res?.success) setClasses(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     loadClasses();
//     setSelectedClass("");
//     setStudents([]);
//   }, [session]);

//   // ---------------- LOAD STUDENTS ----------------
//   const loadStudents = async (classId) => {
//     if (!classId) return;

//     const res = await fetchDataFromApi(
//       `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`
//     );

//     if (res?.success) {
//       setStudents(res.data || []);
//     }
//   };

//   // ---------------- DOWNLOAD FAILED STUDENTS (FIXED ONLY THIS) ----------------
//   const downloadFailedStudents = () => {
//     if (!selectedClass) {
//       context?.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`,
//       `failed_students_${session}.xlsx`
//     );

//     context?.openAlertBox("success", "Downloading failed students...");
//   };

//   // ---------------- LOCK ENTIRE CLASS ----------------
//   const lockClassResult = async () => {
//     if (!selectedClass) {
//       context?.openAlertBox("error", "Select class first");
//       return;
//     }

//     const confirmLock = window.confirm(
//       "Are you sure? Once locked, results cannot be edited."
//     );

//     if (!confirmLock) return;

//     const res = await postData("/api/faculty/lock-class-result", {
//       classId: selectedClass,
//       session,
//     });

//     if (res?.success) {
//       context?.openAlertBox("success", "Class result locked successfully");
//       loadStudents(selectedClass);
//     }
//   };

//   // ---------------- CASE DETECTOR (UNCHANGED) ----------------
//   const detectCase = (s) => {
//     if (!s.isLocked) return "Not Locked Yet";
//     if (!s.isEnrolled) return "Case 7 - Not Enrolled";
//     if (s.isEnrolled && !s.isRegistered) return "Case 5/6 - Not Registered";
//     if (s.isCertified) return "Case 1 - Certified";

//     if (s.nptelExternalAbsent && s.nptelInternal === 25)
//       return "Case 4A - Full Assignment, NPTEL Absent";

//     if (s.collegeExternalAbsent && s.nptelInternal === 25)
//       return "Case 4B - Full Assignment, College Absent";

//     if (s.nptelExternalAbsent)
//       return "Case 3A - NPTEL Absent → College External Used";

//     if (s.collegeExternalAbsent)
//       return "Case 3B - College Absent → NPTEL Only";

//     return "Case 2 - Double Conversion";
//   };

//   // ---------------- CALCULATION DISPLAY (UNCHANGED) ----------------
// const showCalculation = (s) => {
//   if (!s.isLocked) {
//     return <div className="text-gray-400 italic text-xs">Not Locked Yet</div>;
//   }

//   const internal = (((s.nptelInternal || 0) / 25) * 40).toFixed(2);

//   let externalStep = "";

//   if (s.isRegistered && !s.nptelExternalAbsent) {
//     const external = (((s.nptelExternal || 0) / 75) * 60).toFixed(2);
//     externalStep = `${s.nptelExternal}/75 × 60 = ${external}`;
//   } else {
//     externalStep = `College Marks Used = ${s.collegeExternal || 0}`;
//   }

//   const total = ((s.collegeInternal || 0) + (s.collegeExternal || 0)).toFixed(2);

//   return (
//     <div className="text-xs text-left">
//       Internal: {s.nptelInternal || 0}/25 × 40 = {internal}
//       <br />
//       External: {externalStep}
//       <br />
//       Total = {total}
//     </div>
//   );
// };

//   const isClassLocked =
//     students.length > 0 && students.every((s) => s.isLocked);

//   // ---------------- UI ----------------
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Marks Conversion Result</h1>

//       {/* SESSION */}
//       <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}>
//         {years.map((yr) => (
//           <option key={yr}>{yr}</option>
//         ))}
//       </select>

//       <select value={selectedHalf} onChange={(e) => setSelectedHalf(e.target.value)}>
//         <option value="odd">Jan–Jun</option>
//         <option value="even">Jul–Dec</option>
//       </select>

//       {/* CLASS + ACTIONS */}
//       <div className="flex gap-4 mb-6">
//         <select
//           value={selectedClass}
//           onChange={(e) => {
//             setSelectedClass(e.target.value);
//             loadStudents(e.target.value);
//           }}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="">Select Class</option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.subject} | Sem {c.semester} | Sec {c.section}
//             </option>
//           ))}
//         </select>

//         <button
//           onClick={lockClassResult}
//           disabled={isClassLocked || !selectedClass}
//           className={`px-4 py-2 rounded text-white ${
//             isClassLocked ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"
//           }`}
//         >
//           {isClassLocked ? "Result Locked" : "Lock Entire Class"}
//         </button>
//       </div>

//       {/* DOWNLOAD BUTTON */}
//       <button
//         onClick={downloadFailedStudents}
//         disabled={!isClassLocked}
//         className={`px-4 py-2 rounded text-white ${
//           !isClassLocked ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//         }`}
//       >
//         Download Failed Students Excel
//       </button>

//       {/* TABLE (UNCHANGED) */}
//       <div className="overflow-x-auto border rounded-lg mt-4">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2">Roll</th>
//               <th className="p-2">Name</th>
//               <th className="p-2">NPTEL I</th>
//               <th className="p-2">NPTEL E</th>
//               <th className="p-2">College I</th>
//               <th className="p-2">College E</th>
//               <th className="p-2">Total</th>
//               <th className="p-2">Case</th>
//               <th className="p-2">Calculation</th>
//               <th className="p-2">Certified</th>
//               <th className="p-2">Result</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.map((s) => (
//               <tr key={s.rollNo} className="text-center border-t">
//                 <td>{s.rollNo}</td>
//                 <td>{s.name}</td>
//                 <td>{s.nptelInternal ?? "-"}</td>
//                 <td>{s.nptelExternal ?? "-"}</td>
//                 <td>{s.collegeInternal?.toFixed(2) ?? "-"}</td>
//                 <td>{s.collegeExternal ?? "-"}</td>
//                 <td>{s.isLocked ? s.total?.toFixed(2) : "Not Locked"}</td>
//                 <td>{detectCase(s)}</td>
//                 <td>{showCalculation(s)}</td>
//                 <td>{s.isCertified ? "✔" : "✖"}</td>
//                 <td>{s.resultStatus}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MarksConversion;

// import React, { useContext, useEffect, useState } from "react";
// import { fetchDataFromApi, postData, downloadFileFromApi } from "../../utils/api";
// import { MyContext } from "../../App";

// const MarksConversion = ({ classId: propClassId, session: propSession }) => {
//   const context = useContext(MyContext);

//   const [classes, setClasses] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(propClassId || "");
//   const [loadingClasses, setLoadingClasses] = useState(false);

//   // Session handling - use prop if passed from modal, else local state
//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState("odd");

//   const session = propSession ||
//     (selectedHalf === "odd"
//       ? `${selectedYear}-01_${selectedYear}-06`
//       : `${selectedYear}-07_${selectedYear}-12`);

//   // Auto-load when opened from ViewClasses with specific classId
//   useEffect(() => {
//     if (propClassId) {
//       setSelectedClass(propClassId);
//       loadStudents(propClassId);
//     } else {
//       loadClasses();
//     }
//   }, [propClassId]);

//   // Load classes (only if not opened from modal)
//   const loadClasses = async () => {
//     setLoadingClasses(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );
//       if (res?.success) setClasses(res.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoadingClasses(false);
//     }
//   };

//   // Load students
//   const loadStudents = async (classId) => {
//     if (!classId) return;

//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         setStudents(res.data || []);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Download failed students
//   const downloadFailedStudents = () => {
//     if (!selectedClass) {
//       context?.openAlertBox("error", "Select class first");
//       return;
//     }

//     downloadFileFromApi(
//       `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`,
//       `failed_students_${session}.xlsx`
//     );

//     context?.openAlertBox("success", "Downloading failed students...");
//   };

//   // Lock entire class
//   const lockClassResult = async () => {
//     if (!selectedClass) {
//       context?.openAlertBox("error", "Select class first");
//       return;
//     }

//     const confirmLock = window.confirm(
//       "Are you sure? Once locked, results cannot be edited."
//     );

//     if (!confirmLock) return;

//     const res = await postData("/api/faculty/lock-class-result", {
//       classId: selectedClass,
//       session,
//     });

//     if (res?.success) {
//       context?.openAlertBox("success", "Class result locked successfully");
//       loadStudents(selectedClass);
//     }
//   };

//   // Case Detector
//   const detectCase = (s) => {
//     if (!s.isLocked) return "Not Locked Yet";
//     if (!s.isEnrolled) return "Case 7 - Not Enrolled";
//     if (s.isEnrolled && !s.isRegistered) return "Case 5/6 - Not Registered";
//     if (s.isCertified) return "Case 1 - Certified";

//     if (s.nptelExternalAbsent && s.nptelInternal === 25)
//       return "Case 4A - Full Assignment, NPTEL Absent";

//     if (s.collegeExternalAbsent && s.nptelInternal === 25)
//       return "Case 4B - Full Assignment, College Absent";

//     if (s.nptelExternalAbsent)
//       return "Case 3A - NPTEL Absent → College External Used";

//     if (s.collegeExternalAbsent)
//       return "Case 3B - College Absent → NPTEL Only";

//     return "Case 2 - Double Conversion";
//   };

//   // Show Calculation
//   const showCalculation = (s) => {
//     if (!s.isLocked) {
//       return <div className="text-gray-400 italic text-xs">Not Locked Yet</div>;
//     }

//     const internal = (((s.nptelInternal || 0) / 25) * 40).toFixed(2);

//     let externalStep = "";

//     if (s.isRegistered && !s.nptelExternalAbsent) {
//       const external = (((s.nptelExternal || 0) / 75) * 60).toFixed(2);
//       externalStep = `${s.nptelExternal}/75 × 60 = ${external}`;
//     } else {
//       externalStep = `College Marks Used = ${s.collegeExternal || 0}`;
//     }

//     const total = ((s.collegeInternal || 0) + (s.collegeExternal || 0)).toFixed(2);

//     return (
//       <div className="text-xs text-left">
//         Internal: {s.nptelInternal || 0}/25 × 40 = {internal}
//         <br />
//         External: {externalStep}
//         <br />
//         Total = {total}
//       </div>
//     );
//   };

//   const isClassLocked = students.length > 0 && students.every((s) => s.isLocked);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Marks Conversion Result</h1>

//       {/* Session Selection - Hide if opened from modal with pre-selected class */}
//       {!propClassId && (
//         <div className="flex gap-3 mb-6">
//           <select
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(Number(e.target.value))}
//           >
//             {years.map((yr) => (
//               <option key={yr}>{yr}</option>
//             ))}
//           </select>

//           <select
//             value={selectedHalf}
//             onChange={(e) => setSelectedHalf(e.target.value)}
//           >
//             <option value="odd">Jan–Jun</option>
//             <option value="even">Jul–Dec</option>
//           </select>
//         </div>
//       )}

//       {/* Class Selection + Actions */}
//       <div className="flex gap-4 mb-6">
//         {!propClassId && (
//           <select
//             value={selectedClass}
//             onChange={(e) => {
//               const id = e.target.value;
//               setSelectedClass(id);
//               if (id) loadStudents(id);
//             }}
//             className="border px-3 py-2 rounded"
//           >
//             <option value="">Select Class</option>
//             {classes.map((c) => (
//               <option key={c._id} value={c._id}>
//                 {c.subject} | Sem {c.semester} | Sec {c.section}
//               </option>
//             ))}
//           </select>
//         )}

//         <button
//           onClick={lockClassResult}
//           disabled={isClassLocked || !selectedClass}
//           className={`px-4 py-2 rounded text-white ${
//             isClassLocked ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"
//           }`}
//         >
//           {isClassLocked ? "Result Locked" : "Lock Entire Class"}
//         </button>
//       </div>

//       {/* Download Button */}
//       <button
//         onClick={downloadFailedStudents}
//         disabled={!isClassLocked}
//         className={`px-4 py-2 rounded text-white ${
//           !isClassLocked ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//         }`}
//       >
//         Download Failed Students Excel
//       </button>

//       {/* Students Table */}
//       <div className="overflow-x-auto border rounded-lg mt-6">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2">Roll</th>
//               <th className="p-2">Name</th>
//               <th className="p-2">NPTEL I</th>
//               <th className="p-2">NPTEL E</th>
//               <th className="p-2">College I</th>
//               <th className="p-2">College E</th>
//               <th className="p-2">Total</th>
//               <th className="p-2">Case</th>
//               <th className="p-2">Calculation</th>
//               <th className="p-2">Certified</th>
//               <th className="p-2">Result</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.length === 0 ? (
//               <tr>
//                 <td colSpan={11} className="text-center p-8 text-gray-500">
//                   {selectedClass ? "No students found" : "Select a class to view results"}
//                 </td>
//               </tr>
//             ) : (
//               students.map((s) => (
//                 <tr key={s.rollNo} className="text-center border-t">
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{s.nptelInternal ?? "-"}</td>
//                   <td>{s.nptelExternal ?? "-"}</td>
//                   <td>{s.collegeInternal?.toFixed(2) ?? "-"}</td>
//                   <td>{s.collegeExternal ?? "-"}</td>
//                   <td>{s.isLocked ? s.total?.toFixed(2) : "Not Locked"}</td>
//                   <td>{detectCase(s)}</td>
//                   <td>{showCalculation(s)}</td>
//                   <td>{s.isCertified ? "✔" : "✖"}</td>
//                   <td>{s.resultStatus}</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MarksConversion;

import React, { useContext, useEffect, useState, useCallback } from "react";
import {
  fetchDataFromApi,
  postData,
  downloadFileFromApi,
} from "../../utils/api";
import { MyContext } from "../../App";

const MarksConversion = ({ classId: propClassId, session: propSession }) => {
  const context = useContext(MyContext);

  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(propClassId || "");
  const [loading, setLoading] = useState(false);
  const [isClassLocked, setIsClassLocked] = useState(false);

  // Session Handling - FIXED
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedHalf, setSelectedHalf] = useState("odd");

  // Use propSession when passed from modal (this is the most important fix)
  const session =
    propSession ||
    (selectedHalf === "odd"
      ? `${selectedYear}-01_${selectedYear}-06`
      : `${selectedYear}-07_${selectedYear}-12`);

  // Load students
  const loadStudents = useCallback(
    async (classId) => {
      if (!classId) return;
      setLoading(true);

      try {
        const res = await fetchDataFromApi(
          `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`,
        );

        if (res?.success) {
          const data = res.data || [];
          setStudents(data);
          // Check if class is already locked
          const locked =
            data.length > 0 &&
            data.every((s) => s.isLocked || s.isResultLocked);
          setIsClassLocked(locked);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [session],
  );

  // Auto load when opened from modal
  useEffect(() => {
    if (propClassId) {
      setSelectedClass(propClassId);
      loadStudents(propClassId);
    }
  }, [propClassId, loadStudents]);

  // Lock Entire Class - FIXED
  const lockClassResult = async () => {
    if (!selectedClass) {
      context?.openAlertBox("error", "Please select a class first");
      return;
    }

    const confirmLock = window.confirm(
      "Are you sure you want to lock the entire class result?\n\nOnce locked, no further changes can be made.",
    );
    if (!confirmLock) return;

    try {
      const res = await postData("/api/faculty/lock-class-result", {
        classId: selectedClass,
        session: session, // ← Explicitly send session
      });

      if (res?.success) {
        context?.openAlertBox("success", "Class result locked successfully!");
        // Refresh the list
        await loadStudents(selectedClass);
      } else {
        context?.openAlertBox("error", res?.message || "Failed to lock class");
      }
    } catch (err) {
      console.error(err);
      context?.openAlertBox("error", "Server error while locking class");
    }
  };

  // Download failed students
  const downloadFailedStudents = () => {
    if (!selectedClass || !isClassLocked) return;

    downloadFileFromApi(
      `/api/faculty/failed-students?classId=${selectedClass}&session=${encodeURIComponent(session)}`,
      `failed_students_${session}.xlsx`,
    );
  };
  const detectCase = (s) => {
    if (!s.isLocked) return "Not Locked Yet";
    if (!s.isEnrolled) return "Case 7 - Not Enrolled";
    if (s.isEnrolled && !s.isRegistered) return "Case 5/6 - Not Registered";
    if (s.isCertified) return "Case 1 - Certified";

    if (s.nptelExternalAbsent && s.nptelInternal === 25)
      return "Case 4A - Full Assignment, NPTEL Absent";

    if (s.collegeExternalAbsent && s.nptelInternal === 25)
      return "Case 4B - Full Assignment, College Absent";

    if (s.nptelExternalAbsent)
      return "Case 3A - NPTEL Absent → College External Used";

    if (s.collegeExternalAbsent) return "Case 3B - College Absent → NPTEL Only";

    return "Case 2 - Double Conversion";
  };

  //   // ---------------- CALCULATION DISPLAY (UNCHANGED) ----------------
  const showCalculation = (s) => {
    if (!s.isLocked) {
      return <div className="text-gray-400 italic text-xs">Not Locked Yet</div>;
    }

    const internal = (((s.nptelInternal || 0) / 25) * 40).toFixed(2);

    let externalStep = "";

    if (s.isRegistered && !s.nptelExternalAbsent) {
      const external = (((s.nptelExternal || 0) / 75) * 60).toFixed(2);
      externalStep = `${s.nptelExternal}/75 × 60 = ${external}`;
    } else {
      externalStep = `College Marks Used = ${s.collegeExternal || 0}`;
    }

    const total = ((s.collegeInternal || 0) + (s.collegeExternal || 0)).toFixed(
      2,
    );

    return (
      <div className="text-xs text-left">
        Internal: {s.nptelInternal || 0}/25 × 40 = {internal}
        <br />
        External: {externalStep}
        <br />
        Total = {total}
      </div>
    );
  };
  // const isClassLocked =
  //   students.length > 0 && students.every((s) => s.isLocked);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Marks Conversion & Result Lock
      </h1>

      {/* Session selector - hide when propSession is passed */}
      {!propSession && (
        <div className="flex gap-3 mb-6">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
          >
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
          <select
            value={selectedHalf}
            onChange={(e) => setSelectedHalf(e.target.value)}
          >
            <option value="odd">Jan–Jun</option>
            <option value="even">Jul–Dec</option>
          </select>
        </div>
      )}

      <div className="flex gap-4 mb-6 items-center">
        {!propClassId && (
          <select
            value={selectedClass}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedClass(id);
              if (id) loadStudents(id);
            }}
            className="border px-4 py-2 rounded"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.subject} | Sem {c.semester} | Sec {c.section}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={lockClassResult}
          disabled={isClassLocked || !selectedClass || loading}
          className={`px-6 py-2.5 rounded-xl text-white font-medium transition-all ${
            isClassLocked
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {isClassLocked ? "✅ Result Already Locked" : "🔒 Lock Entire Class"}
        </button>
      </div>

      <button
        onClick={downloadFailedStudents}
        disabled={!isClassLocked}
        className={`px-6 py-2.5 rounded-xl text-white font-medium ${
          !isClassLocked ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        Download Failed Students
      </button>

      {/* Table remains same... */}
      {loading ? (
        <div className="text-center py-10">Loading...</div>
      ) : (
        <div className="overflow-x-auto border rounded-lg mt-6">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Roll</th>
                <th className="p-2">Name</th>
                <th className="p-2">NPTEL I</th>
                <th className="p-2">NPTEL E</th>
                <th className="p-2">College I</th>
                <th className="p-2">College E</th>
                <th className="p-2">Total</th>
                <th className="p-2">Case</th>
                <th className="p-2">Calculation</th>
                <th className="p-2">Certified</th>
                <th className="p-2">Result</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center p-8 text-gray-500">
                    {selectedClass
                      ? "No students found"
                      : "Select a class to view results"}
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.rollNo} className="text-center border-t">
                    <td>{s.rollNo}</td>
                    <td>{s.name}</td>
                    <td>{s.nptelInternal ?? "-"}</td>
                    <td>{s.nptelExternal ?? "-"}</td>
                    <td>{s.collegeInternal?.toFixed(2) ?? "-"}</td>
                    <td>{s.collegeExternal ?? "-"}</td>
                    <td>{s.isLocked ? s.total?.toFixed(2) : "Not Locked"}</td>
                    <td>{detectCase(s)}</td>
                    <td>{showCalculation(s)}</td>
                    <td>{s.isCertified ? "✔" : "✖"}</td>
                    <td>{s.resultStatus}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MarksConversion;
