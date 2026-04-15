

// working wokring 

// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi, postData } from "../../utils/api";
// import { MyContext } from "../../App";

// const UploadMarks = () => {
//   const context = useContext(MyContext);

//   // Classes & session
//   const [loadingClasses, setLoadingClasses] = useState(false);
//   const [classes, setClasses] = useState([]);
//   const [selectedClass, setSelectedClass] = useState("");

//   // Students
//   const [students, setStudents] = useState([]);
//   const [loadingStudents, setLoadingStudents] = useState(false);

//   // Editing & locking
//   const [editingRows, setEditingRows] = useState({});
//   const [lockedRows, setLockedRows] = useState({});

//   // Session selection
//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);
//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState("odd");

//   const session =
//     selectedHalf === "odd"
//       ? `${selectedYear}-01_${selectedYear}-06`
//       : `${selectedYear}-07_${selectedYear}-12`;

//   // Load classes for session
//   const loadClasses = async () => {
//     setLoadingClasses(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//       );
//       if (res?.success) setClasses(res.data || []);
//       else setClasses([]);
//     } catch (err) {
//       console.error(err);
//       setClasses([]);
//     } finally {
//       setLoadingClasses(false);
//       setSelectedClass("");
//       setStudents([]);
//     }
//   };

//   // Load students for class
//   const loadStudents = async (classId) => {
//     if (!classId) return;

//     setLoadingStudents(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`
//       );

//       if (res?.success) {
//         const formatted = (res.data || []).map((s) => ({
//           ...s,
//           nptelInternal: s.nptelInternal ?? "",
//           nptelExternal: s.nptelExternal ?? "",
//           collegeExternalManual: s.collegeExternalRaw ?? s.collegeExternal ?? "", // Prefer raw if available
//           nptelExternalAbsent: s.nptelExternalAbsent ?? false,
//           collegeExternalAbsent: s.collegeExternalAbsent ?? false,
//           hasCertificate: s.hasCertificate ?? false,
//           marksEntered: s.marksEntered ?? false,
//         }));

//         setStudents(formatted);

//         const lockMap = {};
//         formatted.forEach((s) => {
//           if (s.isLocked) lockMap[s.rollNo] = true;
//         });
//         setLockedRows(lockMap);
//       } else {
//         setStudents([]);
//       }
//     } catch (err) {
//       console.error(err);
//       setStudents([]);
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   // Update student field
//   const updateField = (index, field, value) => {
//     setStudents((prev) => {
//       const copy = [...prev];

//       // Checkboxes with mutual exclusivity
//       if (["nptelExternalAbsent", "collegeExternalAbsent", "hasCertificate"].includes(field)) {
//         copy[index][field] = value;

//         if (value) {
//           if (field === "nptelExternalAbsent") {
//             copy[index].hasCertificate = false;
//             copy[index].collegeExternalAbsent = false;
//             copy[index].nptelExternal = "";
//             copy[index].collegeExternalManual = "";
//           }
//           if (field === "collegeExternalAbsent") {
//             copy[index].hasCertificate = false;
//             copy[index].nptelExternalAbsent = false;
//             copy[index].collegeExternalManual = "";
//           }
//           if (field === "hasCertificate") {
//             copy[index].collegeExternalAbsent = false;
//             copy[index].nptelExternalAbsent = false;
//             copy[index].collegeExternalManual = "";
//           }
//         }
//       } 
//       // Enrolled / Registered logic
//       else if (field === "isEnrolled" || field === "isRegistered") {
//         copy[index][field] = value;
//         if (field === "isEnrolled" && !value) {
//           copy[index].isRegistered = false;
//           copy[index].nptelInternal = "";
//           copy[index].nptelExternal = "";
//           copy[index].collegeExternalManual = "";
//           copy[index].nptelExternalAbsent = false;
//           copy[index].collegeExternalAbsent = false;
//           copy[index].hasCertificate = false;
//         }
//         if (field === "isRegistered" && !value) {
//           copy[index].nptelExternal = "";
//         }
//       } 
//       // Marks fields
//       else {
//         const num = Number(value);
//         if (value === "" || isNaN(num)) {
//           copy[index][field] = "";
//         } else {
//           if (field === "nptelInternal" && (num < 0 || num > 25)) return prev;
//           if (field === "nptelExternal" && (num < 0 || num > 75)) return prev;
//           if (field === "collegeExternalManual" && (num < 0 || num > 60)) return prev;
//           copy[index][field] = num;
//         }
//       }

//       return copy;
//     });
//   };

//   const isInternalEnabled = (s, editing, locked) => editing && s.isEnrolled && !locked;
//   const isExternalEnabled = (s, editing, locked) => editing && s.isRegistered && !locked;
//   const isCollegeEnabled = (s, editing, locked) => editing && !locked && !s.hasCertificate;

//   // Upload student marks
//   const uploadMarks = async (student) => {
//     try {
//       const body = {
//         isEnrolled: !!student.isEnrolled,
//         isRegistered: !!student.isRegistered,
//         nptelExternalAbsent: !!student.nptelExternalAbsent,
//         collegeExternalAbsent: !!student.collegeExternalAbsent,
//       };

//       if (student.nptelInternal !== "") body.nptelInternal = Number(student.nptelInternal);
//       if (student.nptelExternal !== "") body.nptelExternal = Number(student.nptelExternal);
//       if (student.collegeExternalManual !== "") {
//         body.collegeExternalManual = Number(student.collegeExternalManual);
//       }

//       const res = await postData("/api/faculty/uploadStudentsMarks", {
//         ...body,
//         session,
//         rollNo: student.rollNo,
//         classId: selectedClass,
//       });

//       if (res?.success) {
//         context.openAlertBox("success", "Marks saved successfully");
//         setEditingRows((prev) => {
//           const next = { ...prev };
//           delete next[student.rollNo];
//           return next;
//         });
//         loadStudents(selectedClass);   // Refresh to show latest raw/calculated values
//       } else {
//         context.openAlertBox("error", res?.message || "Save failed");
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Upload failed");
//     }
//   };

//   // Lock student row
//   const lockRow = async (student) => {
//     try {
//       const res = await postData(`/api/faculty/lockStudentMarks/${student.rollNo}`, {
//         session,
//         classId: selectedClass,
//       });

//       if (res?.success) {
//         context.openAlertBox("success", `Marks locked for ${student.rollNo}`);
//         setLockedRows((prev) => ({ ...prev, [student.rollNo]: true }));
//         loadStudents(selectedClass);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Get row status
//   const getStatus = (s, editing, locked) => {
//     if (locked) return "locked";
//     if (editing) return "editing";
//     const hasAnyMark = 
//       s.nptelInternal > 0 || 
//       s.nptelExternal > 0 || 
//       s.collegeExternalManual > 0 || 
//       s.marksEntered;
//     return hasAnyMark ? "saved" : "notTouched";
//   };

//   // Reload classes when session changes
//   useEffect(() => {
//     loadClasses();
//   }, [session]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">NPTEL / College Marks Upload</h1>

//       {/* Year & Half Selection */}
//       <div className="flex gap-3 mb-6">
//         <select 
//           value={selectedYear} 
//           onChange={(e) => setSelectedYear(Number(e.target.value))} 
//           className="border rounded px-3 py-1"
//         >
//           {years.map((yr) => (
//             <option key={yr} value={yr}>{yr}</option>
//           ))}
//         </select>
//         <select 
//           value={selectedHalf} 
//           onChange={(e) => setSelectedHalf(e.target.value)} 
//           className="border rounded px-3 py-1"
//         >
//           <option value="odd">Jan–Jun</option>
//           <option value="even">Jul–Dec</option>
//         </select>
//       </div>

//       {/* Class Selection */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium">Select Class</label>
//         <select
//           value={selectedClass}
//           onChange={(e) => {
//             const id = e.target.value;
//             setSelectedClass(id);
//             if (id) loadStudents(id);
//             else setStudents([]);
//           }}
//           className="border rounded px-3 py-1"
//         >
//           <option value="">
//             {loadingClasses ? "Loading classes..." : classes.length === 0 ? "No classes found" : "Select class"}
//           </option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.subject} | Sem {c.semester} | Sec {c.section}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Students Table */}
//       {loadingStudents ? (
//         <div className="text-center p-10">Loading students...</div>
//       ) : (
//         <div className="overflow-x-auto border rounded-xl">
//           <table className="min-w-full text-sm">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-4 py-3">Roll No</th>
//                 <th className="px-4 py-3">Name</th>
//                 <th>Enrolled</th>
//                 <th>Registered</th>
//                 <th>Internal (25)</th>
//                 <th>NPTEL External (75)</th>
//                 <th>NPTEL Absent</th>
//                 <th>Certified</th>
//                 <th>College External (60)</th>
//                 <th>College Absent</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {students.length === 0 ? (
//                 <tr>
//                   <td colSpan={12} className="text-center p-6 text-gray-500">
//                     {selectedClass ? "No students found for this class" : "Select a class to see students"}
//                   </td>
//                 </tr>
//               ) : (
//                 students.map((s, index) => {
//                   const editing = editingRows[s.rollNo];
//                   const locked = lockedRows[s.rollNo];
//                   const status = getStatus(s, editing, locked);

//                   return (
//                     <tr key={s.rollNo} className="border-t">
//                       <td className="px-4 py-3">{s.rollNo}</td>
//                       <td className="px-4 py-3">{s.name}</td>

//                       <td className="text-center">
//                         <input 
//                           type="checkbox" 
//                           checked={!!s.isEnrolled} 
//                           disabled={!editing || locked} 
//                           onChange={(e) => updateField(index, "isEnrolled", e.target.checked)} 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="checkbox" 
//                           checked={!!s.isRegistered} 
//                           disabled={!editing || locked || !s.isEnrolled} 
//                           onChange={(e) => updateField(index, "isRegistered", e.target.checked)} 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="number" 
//                           value={s.nptelInternal} 
//                           disabled={!isInternalEnabled(s, editing, locked)} 
//                           onChange={(e) => updateField(index, "nptelInternal", e.target.value)} 
//                           className="w-20 border text-center" 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="number" 
//                           value={s.nptelExternal} 
//                           disabled={!isExternalEnabled(s, editing, locked) || s.nptelExternalAbsent} 
//                           onChange={(e) => updateField(index, "nptelExternal", e.target.value)} 
//                           className="w-20 border text-center" 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="checkbox" 
//                           checked={!!s.nptelExternalAbsent} 
//                           disabled={!editing || locked} 
//                           onChange={(e) => updateField(index, "nptelExternalAbsent", e.target.checked)} 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="checkbox" 
//                           checked={!!s.hasCertificate} 
//                           disabled={!editing || locked} 
//                           onChange={(e) => updateField(index, "hasCertificate", e.target.checked)} 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="number" 
//                           value={s.collegeExternalManual} 
//                           disabled={!isCollegeEnabled(s, editing, locked) || s.collegeExternalAbsent} 
//                           onChange={(e) => updateField(index, "collegeExternalManual", e.target.value)} 
//                           className="w-20 border text-center" 
//                         />
//                       </td>
//                       <td className="text-center">
//                         <input 
//                           type="checkbox" 
//                           checked={!!s.collegeExternalAbsent} 
//                           disabled={!editing || locked} 
//                           onChange={(e) => updateField(index, "collegeExternalAbsent", e.target.checked)} 
//                         />
//                       </td>
//                       <td className="text-center font-medium">
//                         {status === "locked" && "Locked"}
//                         {status === "editing" && "Editing"}
//                         {status === "saved" && "Saved"}
//                         {status === "notTouched" && "Not Edited Yet"}
//                       </td>
//                       <td className="flex gap-2 justify-center py-3">
//                         {!editing && !locked && (
//                           <button
//                             onClick={() => setEditingRows((p) => ({ ...p, [s.rollNo]: true }))}
//                             className="bg-yellow-500 text-white px-3 py-1 rounded text-xs"
//                           >
//                             Edit
//                           </button>
//                         )}

//                         {editing && !locked && (
//                           <button
//                             onClick={() => uploadMarks(s)}
//                             className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
//                           >
//                             Upload
//                           </button>
//                         )}

//                         {status === "saved" && !locked && (
//                           <button
//                             onClick={() => lockRow(s)}
//                             className="bg-red-600 text-white px-3 py-1 rounded text-xs"
//                           >
//                             Lock
//                           </button>
//                         )}

//                         {editing && !locked && (
//                           <button disabled className="bg-red-300 text-white px-3 py-1 rounded text-xs cursor-not-allowed">
//                             Lock
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UploadMarks;



import React, { useEffect, useState, useContext } from "react";
import { fetchDataFromApi, postData } from "../../utils/api";
import { MyContext } from "../../App";

const UploadMarks = ({ classId: propClassId, session: propSession }) => {
  const context = useContext(MyContext);

  const [loadingClasses, setLoadingClasses] = useState(false);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(propClassId || "");

  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  const [editingRows, setEditingRows] = useState({});
  const [lockedRows, setLockedRows] = useState({});

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedHalf, setSelectedHalf] = useState("odd");

  const session = propSession || 
    (selectedHalf === "odd" 
      ? `${selectedYear}-01_${selectedYear}-06` 
      : `${selectedYear}-07_${selectedYear}-12`);

  // Auto-load when opened from ViewClasses with specific classId
  useEffect(() => {
    if (propClassId) {
      setSelectedClass(propClassId);
      loadStudents(propClassId);
    } else {
      loadClasses();
    }
  }, [propClassId]);

  const loadClasses = async () => {
    setLoadingClasses(true);
    try {
      const res = await fetchDataFromApi(`/api/faculty/view-classes?session=${encodeURIComponent(session)}`);
      if (res?.success) setClasses(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingClasses(false);
    }
  };

  const loadStudents = async (classId) => {
    if (!classId) return;
    setLoadingStudents(true);
    try {
      const res = await fetchDataFromApi(
        `/api/faculty/view-students?classId=${classId}&session=${encodeURIComponent(session)}`
      );
      if (res?.success) {
        const formatted = (res.data || []).map((s) => ({
          ...s,
          nptelInternal: s.nptelInternal ?? "",
          nptelExternal: s.nptelExternal ?? "",
          collegeExternalManual: s.collegeExternalRaw ?? s.collegeExternal ?? "",
          nptelExternalAbsent: s.nptelExternalAbsent ?? false,
          collegeExternalAbsent: s.collegeExternalAbsent ?? false,
          hasCertificate: s.hasCertificate ?? false,
          marksEntered: s.marksEntered ?? false,
        }));
        setStudents(formatted);

        const lockMap = {};
        formatted.forEach((s) => {
          if (s.isLocked) lockMap[s.rollNo] = true;
        });
        setLockedRows(lockMap);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingStudents(false);
    }
  };

  // Your existing updateField, uploadMarks, lockRow, getStatus functions remain unchanged
  // const updateField = (index, field, value) => { /* ... your code ... */ };

    const updateField = (index, field, value) => {
    setStudents((prev) => {
      const copy = [...prev];

      // Checkboxes with mutual exclusivity
      if (["nptelExternalAbsent", "collegeExternalAbsent", "hasCertificate"].includes(field)) {
        copy[index][field] = value;

        if (value) {
          if (field === "nptelExternalAbsent") {
            copy[index].hasCertificate = false;
            copy[index].collegeExternalAbsent = false;
            copy[index].nptelExternal = "";
            copy[index].collegeExternalManual = "";
          }
          if (field === "collegeExternalAbsent") {
            copy[index].hasCertificate = false;
            copy[index].nptelExternalAbsent = false;
            copy[index].collegeExternalManual = "";
          }
          if (field === "hasCertificate") {
            copy[index].collegeExternalAbsent = false;
            copy[index].nptelExternalAbsent = false;
            copy[index].collegeExternalManual = "";
          }
        }
      } 
      // Enrolled / Registered logic
      else if (field === "isEnrolled" || field === "isRegistered") {
        copy[index][field] = value;
        if (field === "isEnrolled" && !value) {
          copy[index].isRegistered = false;
          copy[index].nptelInternal = "";
          copy[index].nptelExternal = "";
          copy[index].collegeExternalManual = "";
          copy[index].nptelExternalAbsent = false;
          copy[index].collegeExternalAbsent = false;
          copy[index].hasCertificate = false;
        }
        if (field === "isRegistered" && !value) {
          copy[index].nptelExternal = "";
        }
      } 
      // Marks fields
      else {
        const num = Number(value);
        if (value === "" || isNaN(num)) {
          copy[index][field] = "";
        } else {
          if (field === "nptelInternal" && (num < 0 || num > 25)) return prev;
          if (field === "nptelExternal" && (num < 0 || num > 75)) return prev;
          if (field === "collegeExternalManual" && (num < 0 || num > 60)) return prev;
          copy[index][field] = num;
        }
      }

      return copy;
    });
  };
  const isInternalEnabled = (s, editing, locked) => editing && s.isEnrolled && !locked;
  const isExternalEnabled = (s, editing, locked) => editing && s.isRegistered && !locked;
  const isCollegeEnabled = (s, editing, locked) => editing && !locked && !s.hasCertificate;

  // const uploadMarks = async (student) => { /* ... your code ... */ };
  // const lockRow = async (student) => { /* ... your code ... */ };
  // const getStatus = (s, editing, locked) => { /* ... your code ... */ };
//   // Upload student marks
  const uploadMarks = async (student) => {
    try {
      const body = {
        isEnrolled: !!student.isEnrolled,
        isRegistered: !!student.isRegistered,
        nptelExternalAbsent: !!student.nptelExternalAbsent,
        collegeExternalAbsent: !!student.collegeExternalAbsent,
      };

      if (student.nptelInternal !== "") body.nptelInternal = Number(student.nptelInternal);
      if (student.nptelExternal !== "") body.nptelExternal = Number(student.nptelExternal);
      if (student.collegeExternalManual !== "") {
        body.collegeExternalManual = Number(student.collegeExternalManual);
      }

      const res = await postData("/api/faculty/uploadStudentsMarks", {
        ...body,
        session,
        rollNo: student.rollNo,
        classId: selectedClass,
      });

      if (res?.success) {
        context.openAlertBox("success", "Marks saved successfully");
        setEditingRows((prev) => {
          const next = { ...prev };
          delete next[student.rollNo];
          return next;
        });
        loadStudents(selectedClass);   // Refresh to show latest raw/calculated values
      } else {
        context.openAlertBox("error", res?.message || "Save failed");
      }
    } catch (err) {
      console.error(err);
      context.openAlertBox("error", "Upload failed");
    }
  };

  // Lock student row
  const lockRow = async (student) => {
    try {
      const res = await postData(`/api/faculty/lockStudentMarks/${student.rollNo}`, {
        session,
        classId: selectedClass,
      });

      if (res?.success) {
        context.openAlertBox("success", `Marks locked for ${student.rollNo}`);
        setLockedRows((prev) => ({ ...prev, [student.rollNo]: true }));
        loadStudents(selectedClass);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Get row status
  const getStatus = (s, editing, locked) => {
    if (locked) return "locked";
    if (editing) return "editing";
    const hasAnyMark = 
      s.nptelInternal > 0 || 
      s.nptelExternal > 0 || 
      s.collegeExternalManual > 0 || 
      s.marksEntered;
    return hasAnyMark ? "saved" : "notTouched";
  };

  // Reload classes when session changes
  useEffect(() => {
    loadClasses();
  }, [session]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">NPTEL / College Marks Upload</h1>

      {/* Show class selector only if not opened from modal */}
      {!propClassId && (
        <div className="flex gap-3 mb-6">
          <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="border rounded px-3 py-1">
            {years.map((yr) => <option key={yr} value={yr}>{yr}</option>)}
          </select>
          <select value={selectedHalf} onChange={(e) => setSelectedHalf(e.target.value)} className="border rounded px-3 py-1">
            <option value="odd">Jan–Jun</option>
            <option value="even">Jul–Dec</option>
          </select>
        </div>
      )}

      {/* Class Selection - Hide if pre-selected */}
      {!propClassId && (
        <div className="mb-6 flex items-center gap-3">
          <label className="font-medium">Select Class</label>
          <select
            value={selectedClass}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedClass(id);
              if (id) loadStudents(id);
            }}
            className="border rounded px-3 py-1"
          >
            <option value="">
              {loadingClasses ? "Loading classes..." : classes.length === 0 ? "No classes found" : "Select class"}
            </option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.subject} | Sem {c.semester} | Sec {c.section}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Your existing table code here (unchanged) */}
      {loadingStudents ? (
        <div className="text-center p-10">Loading students...</div>
      ) : (
        <div className="overflow-x-auto border rounded-xl">
           <table className="min-w-full text-sm">
             <thead className="bg-gray-100">
               <tr>
                 <th className="px-4 py-3">Roll No</th>
                 <th className="px-4 py-3">Name</th>
                 <th>Enrolled</th>
                 <th>Registered</th>
                 <th>Internal (25)</th>
                 <th>NPTEL External (75)</th>
                 <th>NPTEL Absent</th>
                 <th>Certified</th>
                 <th>College External (60)</th>
                 <th>College Absent</th>
                 <th>Status</th>
                 <th>Actions</th>
               </tr>
             </thead>

             <tbody>
               {students.length === 0 ? (
                 <tr>
                   <td colSpan={12} className="text-center p-6 text-gray-500">
                     {selectedClass ? "No students found for this class" : "Select a class to see students"}
                   </td>
                 </tr>
               ) : (
                 students.map((s, index) => {
                   const editing = editingRows[s.rollNo];
                   const locked = lockedRows[s.rollNo];
                   const status = getStatus(s, editing, locked);

                   return (
                     <tr key={s.rollNo} className="border-t">
                       <td className="px-4 py-3">{s.rollNo}</td>
                       <td className="px-4 py-3">{s.name}</td>

                       <td className="text-center">
                         <input 
                           type="checkbox" 
                           checked={!!s.isEnrolled} 
                           disabled={!editing || locked} 
                           onChange={(e) => updateField(index, "isEnrolled", e.target.checked)} 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="checkbox" 
                           checked={!!s.isRegistered} 
                           disabled={!editing || locked || !s.isEnrolled} 
                           onChange={(e) => updateField(index, "isRegistered", e.target.checked)} 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="number" 
                           value={s.nptelInternal} 
                           disabled={!isInternalEnabled(s, editing, locked)} 
                           onChange={(e) => updateField(index, "nptelInternal", e.target.value)} 
                           className="w-20 border text-center" 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="number" 
                           value={s.nptelExternal} 
                           disabled={!isExternalEnabled(s, editing, locked) || s.nptelExternalAbsent} 
                           onChange={(e) => updateField(index, "nptelExternal", e.target.value)} 
                           className="w-20 border text-center" 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="checkbox" 
                           checked={!!s.nptelExternalAbsent} 
                           disabled={!editing || locked} 
                           onChange={(e) => updateField(index, "nptelExternalAbsent", e.target.checked)} 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="checkbox" 
                           checked={!!s.hasCertificate} 
                           disabled={!editing || locked} 
                           onChange={(e) => updateField(index, "hasCertificate", e.target.checked)} 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="number" 
                           value={s.collegeExternalManual} 
                           disabled={!isCollegeEnabled(s, editing, locked) || s.collegeExternalAbsent} 
                           onChange={(e) => updateField(index, "collegeExternalManual", e.target.value)} 
                           className="w-20 border text-center" 
                         />
                       </td>
                       <td className="text-center">
                         <input 
                           type="checkbox" 
                           checked={!!s.collegeExternalAbsent} 
                           disabled={!editing || locked} 
                           onChange={(e) => updateField(index, "collegeExternalAbsent", e.target.checked)} 
                         />
                       </td>
                       <td className="text-center font-medium">
                         {status === "locked" && "Locked"}
                         {status === "editing" && "Editing"}
                         {status === "saved" && "Saved"}
                         {status === "notTouched" && "Not Edited Yet"}
                       </td>
                       <td className="flex gap-2 justify-center py-3">
                         {!editing && !locked && (
                           <button
                             onClick={() => setEditingRows((p) => ({ ...p, [s.rollNo]: true }))}
                             className="bg-yellow-500 text-white px-3 py-1 rounded text-xs"
                           >
                             Edit
                           </button>
                         )}

                         {editing && !locked && (
                           <button
                             onClick={() => uploadMarks(s)}
                             className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                           >
                             Upload
                           </button>
                         )}

                         {status === "saved" && !locked && (
                           <button
                             onClick={() => lockRow(s)}
                             className="bg-red-600 text-white px-3 py-1 rounded text-xs"
                           >
                             Lock
                           </button>
                         )}

                         {editing && !locked && (
                           <button disabled className="bg-red-300 text-white px-3 py-1 rounded text-xs cursor-not-allowed">
                             Lock
                           </button>
                         )}
                       </td>
                     </tr>
                   );
                 })
               )}
             </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

export default UploadMarks;