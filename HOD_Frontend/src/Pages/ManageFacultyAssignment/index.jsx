import React, { useContext, useEffect, useState } from "react";
import { deleteData, fetchDataFromApi, postData } from "../../utils/api";
import { MyContext } from "../../App.jsx";
import { 
  Users, 
  Plus, 
  Trash2, 
  ChevronRight, 
  BookOpen, 
  Calendar,
  UserPlus
} from "lucide-react";
import { Dialog, Slide } from "@mui/material";
import { useNavigate } from "react-router-dom";
const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
const sections = ["A", "B", "C"];

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ManageFacultyAssignments = () => {
  const context = useContext(MyContext);
  const [semester, setSemester] = useState(1);
  const [faculties, setFaculties] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openFaculty, setOpenFaculty] = useState(null);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [newSubjectCode, setNewSubjectCode] = useState("");

  // Session Logic
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const defaultHalf = currentMonth <= 6 ? "odd" : "even";
  const [selectedHalf, setSelectedHalf] = useState(defaultHalf);
const navigate = useNavigate();
  const session = selectedHalf === "odd"
    ? `${currentYear}-01_${currentYear}-06`
    : `${currentYear}-07_${currentYear}-12`;

  useEffect(() => {
    loadFaculties();
  }, []);

  useEffect(() => {
    loadSubjects(semester, session);
  }, [semester, session]);

  const loadFaculties = async () => {
    const res = await fetchDataFromApi("/api/hod/all-faculties");
    if (res?.success) setFaculties(res.data || []);
  };

  const loadSubjects = async (sem, sess) => {
    setLoading(true);
    try {
      const subjectMap = {};
      for (const sec of sections) {
        const res = await fetchDataFromApi(
          `/api/hod/subjects-with-assignment/${sem}/${sec}?session=${encodeURIComponent(sess)}`
        );
        if (res?.success) {
          res.data.forEach((sub) => {
            const key = sub.subjectCode;
            if (!subjectMap[key]) {
              subjectMap[key] = {
                _id: sub._id,
                subjectName: sub.subjectName,
                subjectCode: sub.subjectCode,
                sections: {},
              };
            }
            subjectMap[key].sections[sec] = sub.assigned
              ? { assigned: true, facultyName: sub.facultyName, assignmentId: sub.assignmentId }
              : { assigned: false };
          });
        }
      }
      setSubjects(Object.values(subjectMap));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

 // Update this function in ManageFacultyAssignments
const handleAddSubject = async () => {
  if (!newSubjectName.trim() || !newSubjectCode.trim()) {
    alert("Please fill subject name and code");
    return;
  }

  const res = await postData("/api/hod/create-subject", {
    semester,
    subjectName: newSubjectName.trim(),
    subjectCode: newSubjectCode.trim(),
    session, // <--- ADD THIS LINE HERE
  });

  if (res?.success) {
    alert("Subject added successfully");
    setShowAddModal(false);
    setNewSubjectName("");
    setNewSubjectCode("");
    loadSubjects(semester, session); // Pass session here too for refresh
  } else {
    alert(res?.message || "Failed to add subject");
  }
};

  const assignSubject = async (subject, section, facultyId) => {
    const res = await postData("/api/hod/assign-subject", {
      facultyId, semester, section,
      subject: subject.subjectName,
      subjectCode: subject.subjectCode,
      session,
    });
    if (res?.success) {
      context?.openAlertBox("success", "Successfully Assigned");
      loadSubjects(semester, session);
    }
  };

  const removeAssignment = async (assignmentId) => {
    if (!window.confirm("Remove this assignment?")) return;
    const res = await deleteData(`/api/hod/remove-assignment/${assignmentId}`);
    if (res?.success) {
      context?.openAlertBox("success", "Assignment Removed");
      loadSubjects(semester, session);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#1A1C1E] p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
          <div className="flex items-center gap-5">
            <div className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <UserPlus size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Faculty Assignments</h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">HOD Control Center • {currentYear}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
             <button 
    onClick={() => navigate("/hod/create-faculty")}
    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 rounded-2xl text-xs font-black text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-500/20"
  >
    <Users size={16} /> Add Faculty
  </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 rounded-2xl text-xs font-black text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/20"
            >
              <Plus size={16} /> Add Subject
            </button>

            <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
              <ToggleTab active={selectedHalf === "odd"} onClick={() => setSelectedHalf("odd")} label="Jan – Jun" />
              <ToggleTab active={selectedHalf === "even"} onClick={() => setSelectedHalf("even")} label="Jul – Dec" />
            </div>
          </div>
        </header>

        {/* SEMESTER STRIP */}
        <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-8 no-scrollbar">
          {semesters.map((s) => (
            <button
              key={s}
              onClick={() => setSemester(s)}
              className={`flex-shrink-0 px-6 py-3 rounded-2xl font-black text-sm transition-all border ${
                semester === s 
                ? "bg-slate-900 text-white border-slate-900 shadow-lg" 
                : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"
              }`}
            >
              Semester {s}
            </button>
          ))}
        </div>

        {/* FACULTY GRID */}
        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Fetching assignment data...</div>
        ) : (
          <div className="space-y-4">
            {faculties.map((faculty) => {
              const assigned = [];
              const available = [];
              subjects.forEach((sub) => {
                sections.forEach((sec) => {
                  const info = sub.sections?.[sec] || { assigned: false };
                  if (info.assigned && info.facultyName === faculty.name) {
                    assigned.push({ ...sub, section: sec, assignmentId: info.assignmentId });
                  } else if (!info.assigned) {
                    available.push({ ...sub, section: sec });
                  }
                });
              });

              return (
                <div key={faculty._id} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden transition-all hover:shadow-sm">
                  <button 
                    onClick={() => setOpenFaculty(openFaculty === faculty._id ? null : faculty._id)}
                    className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm">
                        {faculty.name.charAt(0)}
                      </div>
                      <div className="text-left">
                        <span className="block text-lg font-black text-slate-800">{faculty.name}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{assigned.length} Subjects Assigned</span>
                      </div>
                    </div>
                    <ChevronRight 
                      size={20} 
                      className={`text-slate-300 transition-transform ${openFaculty === faculty._id ? "rotate-90 text-indigo-600" : ""}`} 
                    />
                  </button>

                  {openFaculty === faculty._id && (
                    <div className="p-8 bg-[#FCFDFF] border-t border-slate-50">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        
                        {/* LEFT: CURRENTLY ASSIGNED */}
                        <div>
                          <p className="text-[11px] font-black text-emerald-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <BookOpen size={14} /> Current Load
                          </p>
                          <div className="space-y-3">
                            {assigned.length === 0 ? (
                              <div className="py-10 border-2 border-dashed border-slate-100 rounded-3xl text-center text-slate-300 text-xs font-bold">No subjects assigned</div>
                            ) : (
                              assigned.map((item) => (
                                <div key={item.assignmentId} className="flex justify-between items-center bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
                                  <div>
                                    <div className="text-sm font-black text-slate-800">{item.subjectName}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase">Sec {item.section} • {item.subjectCode}</div>
                                  </div>
                                  <button 
                                    onClick={() => removeAssignment(item.assignmentId)}
                                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* RIGHT: AVAILABLE TO ASSIGN */}
                        <div>
                          <p className="text-[11px] font-black text-indigo-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Plus size={14} /> Assign New
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {available.map((item, idx) => (
                              <button 
                                key={idx}
                                onClick={() => assignSubject(item, item.section, faculty._id)}
                                className="text-left bg-white border border-slate-200 p-4 rounded-2xl hover:border-indigo-500 transition-all group"
                              >
                                <div className="text-xs font-black text-slate-700 group-hover:text-indigo-600 transition-colors">{item.subjectName}</div>
                                <div className="flex justify-between items-center mt-2">
                                  <span className="text-[9px] font-bold text-slate-400 uppercase">Sec {item.section}</span>
                                  <div className="h-6 w-6 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <Plus size={12} />
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ADD SUBJECT MODAL */}
      <Dialog open={showAddModal} onClose={() => setShowAddModal(false)} TransitionComponent={Transition}>
        <div className="p-8 bg-white max-w-sm">
          <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">New Subject</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">Semester {semester} Entry</p>
          
          <div className="space-y-4 mb-8">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block ml-1">Subject Name</label>
              <input 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
                placeholder="e.g. Data Structures"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block ml-1">Subject Code</label>
              <input 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
                placeholder="e.g. CS-401"
                value={newSubjectCode}
                onChange={(e) => setNewSubjectCode(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 rounded-2xl text-[10px] font-black uppercase text-slate-400 hover:bg-slate-50">Cancel</button>
            <button onClick={handleAddSubject} className="flex-1 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-indigo-500/20">Create</button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

/* Sub Component for Toggle */
const ToggleTab = ({ active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
  >
    {label}
  </button>
);

export default ManageFacultyAssignments;
// import React, { useContext, useEffect, useState } from "react";
// import { deleteData, fetchDataFromApi, postData } from "../../utils/api";
// import {MyContext} from "../../App.jsx"
// const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
// const sections = ["A", "B", "C"];

// const ManageFacultyAssignments = () => {
//   const [semester, setSemester] = useState(1);
//   const [faculties, setFaculties] = useState([]);
//   const [subjects, setSubjects] = useState([]);

//   const [loading, setLoading] = useState(false);

//   // Add modal state
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newSubjectName, setNewSubjectName] = useState("");
//   const [newSubjectCode, setNewSubjectCode] = useState("");

//   // ────────────────────────────────────────────────
//   //  Session selection (two dropdowns → correct format)
//   // ────────────────────────────────────────────────
//   const currentYear = new Date().getFullYear();

//   const years = Array.from(
//     { length: currentYear - 2018 },
//     (_, i) => 2019 + i
//   ); // 2019 → current + some future

//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState("odd"); // odd = Jan-Jun, even = Jul-Dec

//   // This is the value that goes to backend (YYYY-MM_YYYY-MM)
//   const session =
//     selectedHalf === "odd"
//       ? `${selectedYear}-01_${selectedYear}-06`
//       : `${selectedYear}-07_${selectedYear}-12`;

//   // Optional: load existing sessions just for information / debugging
//   const [existingSessions, setExistingSessions] = useState([]);

//   useEffect(() => {
//     const loadSessions = async () => {
//       try {
//         const res = await fetchDataFromApi("/api/hod/available-sessions");
//         if (res?.success) {
//           setExistingSessions(res.data || []);

//           // Optional: try to pre-select latest session
//           if (res.data.length > 0) {
//             const latest = res.data[res.data.length - 1]; // e.g. "2025-07_2025-12"
//             const [start] = latest.split("_");
//             const [year] = start.split("-");
//             setSelectedYear(Number(year));

//             // guess half
//             if (latest.includes("-07_")) {
//               setSelectedHalf("even");
//             } else {
//               setSelectedHalf("odd");
//             }
//           }
//         }
//       } catch (err) {
//         console.error("Failed to load sessions", err);
//       }
//     };

//     loadSessions();
//   }, []);

//   // Load all faculties once
//   useEffect(() => {
//     const loadFaculties = async () => {
//       const res = await fetchDataFromApi("/api/hod/all-faculties");
//       if (res?.success) setFaculties(res.data || []);
//     };
//     loadFaculties();
//   }, []);
// const loadSubjects = async (sem, sess = session) => {   // ← add sess parameter
//   if (!sem) return;
//   setLoading(true);
//   try {
//     const subjectMap = {};
//     for (const sec of sections) {
//       const res = await fetchDataFromApi(
//         `/api/hod/subjects-with-assignment/${sem}/${sec}?session=${encodeURIComponent(sess)}`
//       );
//       if (res?.success) {
//           res.data.forEach((sub) => {
//             const key = sub.subjectCode;
//             if (!subjectMap[key]) {
//               subjectMap[key] = {
//                 _id: sub._id,
//                 subjectName: sub.subjectName,
//                 subjectCode: sub.subjectCode,
//                 sections: {},
//               };
//             }
//             subjectMap[key].sections[sec] = sub.assigned
//               ? {
//                   assigned: true,
//                   facultyName: sub.facultyName,
//                   assignmentId: sub.assignmentId,
//                 }
//               : { assigned: false };
//           });
//         }
//     }
//     setSubjects(Object.values(subjectMap));
//   } catch (err) {
//     console.error("Load subjects failed:", err);
//   } finally {
//     setLoading(false);
//   }
// };
//   // Load subjects + assignment status for every section
//   // const loadSubjects = async (sem) => {
//   //   if (!sem) return;
//   //   setLoading(true);
//   //   try {
//   //     const subjectMap = {};
//   //     for (const sec of sections) {
//   //       const res = await fetchDataFromApi(
//   //         `/api/hod/subjects-with-assignment/${sem}/${sec}`
//   //       );
//   //       if (res?.success) {
//   //         res.data.forEach((sub) => {
//   //           const key = sub.subjectCode;
//   //           if (!subjectMap[key]) {
//   //             subjectMap[key] = {
//   //               _id: sub._id,
//   //               subjectName: sub.subjectName,
//   //               subjectCode: sub.subjectCode,
//   //               sections: {},
//   //             };
//   //           }
//   //           subjectMap[key].sections[sec] = sub.assigned
//   //             ? {
//   //                 assigned: true,
//   //                 facultyName: sub.facultyName,
//   //                 assignmentId: sub.assignmentId,
//   //               }
//   //             : { assigned: false };
//   //         });
//   //       }
//   //     }
//   //     setSubjects(Object.values(subjectMap));
//   //   } catch (err) {
//   //     console.error("Load subjects failed:", err);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   useEffect(() => {
//   loadSubjects(semester, session);
// }, [semester, session]);   // ← important: add session here
// const context=useContext(MyContext)
//   // Add subject
//   const handleAddSubject = async () => {
//     if (!newSubjectName.trim() || !newSubjectCode.trim()) {
//       alert("Please fill subject name and code");
//       return;
//     }
//     const res = await postData("/api/hod/create-subject", {
//       semester,
//       subjectName: newSubjectName.trim(),
//       subjectCode: newSubjectCode.trim(),
//     });
//     if (res?.success) {
//       alert("Subject added successfully");
//       setShowAddModal(false);
//       setNewSubjectName("");
//       setNewSubjectCode("");
//       loadSubjects(semester);
//     } else {
//       alert(res?.message || "Failed to add subject");
//     }
//   };

//   // Assign / Remove assignment
//   const assignSubject = async (subject, section, facultyId) => {
//     console.log("Sending session:", session); // ← helpful for debugging

//     const res = await postData("/api/hod/assign-subject", {
//       facultyId,
//       semester,
//       section,
//       subject: subject.subjectName,
//       subjectCode: subject.subjectCode,
//       session, // ← now correct format: 2025-01_2025-06 or 2025-07_2025-12
//     });

//     if (res?.success) {
//       context?.openAlertBox("success","Successfully Assigned")
//       loadSubjects(semester);
//     } else {
//       alert(res?.message || "Assignment failed");
//     }
//   };

//   const removeAssignment = async (assignmentId) => {
//     if (!window.confirm("Remove this assignment?")) return;
//     const res = await deleteData(`/api/hod/remove-assignment/${assignmentId}`);
//     if (res?.success) loadSubjects(semester);
//     else alert(res?.message || "Remove failed");
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-3xl font-bold">Manage Faculty Assignments</h2>
//         <div className="flex items-center gap-4 flex-wrap">
//           {/* Year dropdown */}
//           <select
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(Number(e.target.value))}
//             className="border rounded px-4 py-2 min-w-[110px]"
//           >
//             {years.map((yr) => (
//               <option key={yr} value={yr}>
//                 {yr}
//               </option>
//             ))}
//           </select>

//           {/* Odd / Even dropdown */}
//           <select
//             value={selectedHalf}
//             onChange={(e) => setSelectedHalf(e.target.value)}
//             className="border rounded px-4 py-2"
//           >
//             <option value="odd">Jan – Jun (Odd)</option>
//             <option value="even">Jul – Dec (Even)</option>
//           </select>

//           {/* Small debug helper - you can remove later */}
//           <span className="text-xs text-gray-500">
//             Session: <strong>{session}</strong>
//           </span>

//           <select
//             value={semester}
//             onChange={(e) => setSemester(Number(e.target.value))}
//             className="border rounded px-4 py-2"
//           >
//             {semesters.map((s) => (
//               <option key={s} value={s}>
//                 Semester {s}
//               </option>
//             ))}
//           </select>

//           <button
//             onClick={() => setShowAddModal(true)}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
//           >
//             + Add Subject
//           </button>
//         </div>
//       </div>

//       {loading ? (
//         <div className="text-center py-10">Loading subjects...</div>
//       ) : (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {faculties.map((faculty) => {
//             const assigned = [];
//             const available = [];
//             subjects.forEach((sub) => {
//               sections.forEach((sec) => {
//                 const info = sub.sections?.[sec] || { assigned: false };
//                 if (info.assigned && info.facultyName === faculty.name) {
//                   assigned.push({
//                     ...sub,
//                     section: sec,
//                     assignmentId: info.assignmentId,
//                   });
//                 } else if (!info.assigned) {
//                   available.push({ ...sub, section: sec });
//                 }
//               });
//             });

//             return (
//               <div
//                 key={faculty._id}
//                 className="bg-white border rounded-xl shadow-sm p-5"
//               >
//                 <h3 className="text-xl font-semibold mb-4">{faculty.name}</h3>

//                 <div className="mb-6">
//                   <p className="text-green-700 font-medium mb-2">
//                     Assigned Subjects
//                   </p>
//                   {assigned.length === 0 ? (
//                     <p className="text-sm text-gray-500">None yet</p>
//                   ) : (
//                     assigned.map((item) => (
//                       <div
//                         key={item.assignmentId}
//                         className="flex justify-between items-center bg-green-50 border border-green-200 rounded p-3 mb-2"
//                       >
//                         <div>
//                           <div className="font-medium">{item.subjectName}</div>
//                           <div className="text-sm text-gray-600">
//                             {item.subjectCode} • Sec {item.section}
//                           </div>
//                         </div>
//                         <button
//                           onClick={() => removeAssignment(item.assignmentId)}
//                           className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </div>

//                 <div>
//                   <p className="text-blue-700 font-medium mb-2">
//                     Available to Assign
//                   </p>
//                   {available.length === 0 ? (
//                     <p className="text-sm text-gray-500">No available subjects</p>
//                   ) : (
//                     available.map((item, idx) => (
//                       <div
//                         key={`${item.subjectCode}-${item.section}-${idx}`}
//                         className="flex justify-between items-center border rounded p-3 mb-2 hover:bg-gray-50"
//                       >
//                         <div>
//                           <div>{item.subjectName}</div>
//                           <div className="text-sm text-gray-500">
//                             {item.subjectCode} • Sec {item.section}
//                           </div>
//                         </div>
//                         <button
//                           onClick={() =>
//                             assignSubject(item, item.section, faculty._id)
//                           }
//                           className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded"
//                         >
//                           Assign
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Add Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md">
//             <h3 className="text-xl font-bold mb-4">Add New Subject</h3>
//             <input
//               className="w-full border rounded px-3 py-2 mb-3"
//               placeholder="Subject Name"
//               value={newSubjectName}
//               onChange={(e) => setNewSubjectName(e.target.value)}
//             />
//             <input
//               className="w-full border rounded px-3 py-2 mb-4"
//               placeholder="Subject Code"
//               value={newSubjectCode}
//               onChange={(e) => setNewSubjectCode(e.target.value)}
//             />
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowAddModal(false)}
//                 className="px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddSubject}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//               >
//                 Add Subject
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageFacultyAssignments;

// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi, postData } from "../../utils/api";

// const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
// const sections = ["A", "B", "C"];

// const ManageFacultyAssignments = () => {
//   const [semester, setSemester] = useState(1);
// const [faculties, setFaculties] = useState([]);
// const [subjects, setSubjects] = useState([]);

// // ✅ ADD BELOW
// // const [session, setSession] = useState("");
// const [sessionsList, setSessionsList] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Add modal state
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newSubjectName, setNewSubjectName] = useState("");
//   const [newSubjectCode, setNewSubjectCode] = useState("");


// // ────────────────────────────────────────────────
// //  1. Replace the single session <select> with two selects
// // ────────────────────────────────────────────────

// const currentYear = new Date().getFullYear();
// const years = Array.from({ length: currentYear - 2019 }, (_, i) => 2020 + i); // 2020 → currentYear

// const sessionParts = [
//   { value: "odd",  label: "Jan – Jun (Odd Semester)" },
//   { value: "even", label: "Jul – Dec (Even Semester)" },
// ];

// // In component:
// const [selectedYear, setSelectedYear] = useState(currentYear);
// const [selectedPart, setSelectedPart] = useState("odd");

// // Computed session value (what backend expects)
// const session = `${selectedYear}-${selectedPart}`;

// // Optional: also keep list of already existing sessions (for validation / pre-selection)
// const [existingSessions, setExistingSessions] = useState([]);

// // ────────────────────────────────────────────────
// //  2. Load available/existing sessions (keep your current logic)
// useEffect(() => {
//   const loadSessions = async () => {
//     try {
//       const res = await fetchDataFromApi("/api/hod/available-sessions");
//       if (res?.success) {
//         setExistingSessions(res.data || []);

//         // Optional: pre-select latest session if exists
//         if (res.data.length > 0) {
//           const latest = res.data[res.data.length - 1]; // e.g. "2025-even"
//           const [year, part] = latest.split("-");
//           setSelectedYear(Number(year));
//           setSelectedPart(part);
//         }
//       }
//     } catch (err) {
//       console.error("Failed to load sessions", err);
//     }
//   };

//   loadSessions();
// }, []);

//   // Load all faculties once
//   useEffect(() => {
//     const loadFaculties = async () => {
//       const res = await fetchDataFromApi("/api/hod/all-faculties");
//       if (res?.success) setFaculties(res.data || []);
//     };
//     loadFaculties();
//   }, []);

//   // Load subjects + assignment status for every section
//   const loadSubjects = async (sem) => {
//     if (!sem) return;
//     setLoading(true);
//     try {
//       const subjectMap = {};
//       for (const sec of sections) {
//         const res = await fetchDataFromApi(
//           `/api/hod/subjects-with-assignment/${sem}/${sec}`
//         );
//         if (res?.success) {
//           res.data.forEach((sub) => {
//             const key = sub.subjectCode;
//             if (!subjectMap[key]) {
//               subjectMap[key] = {
//                 _id: sub._id,
//                 subjectName: sub.subjectName,
//                 subjectCode: sub.subjectCode,
//                 sections: {},
//               };
//             }
//             subjectMap[key].sections[sec] = sub.assigned
//               ? {
//                   assigned: true,
//                   facultyName: sub.facultyName,
//                   assignmentId: sub.assignmentId,
//                 }
//               : { assigned: false };
//           });
//         }
//       }
//       setSubjects(Object.values(subjectMap));
//     } catch (err) {
//       console.error("Load subjects failed:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadSubjects(semester);
//   }, [semester]);

//   // Add subject
//   const handleAddSubject = async () => {
//     if (!newSubjectName.trim() || !newSubjectCode.trim()) {
//       alert("Please fill subject name and code");
//       return;
//     }
//     const res = await postData("/api/hod/create-subject", {
//       semester,
//       subjectName: newSubjectName.trim(),
//       subjectCode: newSubjectCode.trim(),
//     });
//     if (res?.success) {
//       alert("Subject added successfully");
//       setShowAddModal(false);
//       setNewSubjectName("");
//       setNewSubjectCode("");
//       loadSubjects(semester);
//     } else {
//       alert(res?.message || "Failed to add subject");
//     }
//   };

//   // Assign / Remove assignment
//   const assignSubject = async (subject, section, facultyId) => {
//   const res = await postData("/api/hod/assign-subject", {
//   facultyId,
//   semester,
//   section,
//   subject: subject.subjectName,
//   subjectCode: subject.subjectCode,
//   session, // ✅ dynamic
// });
//     if (res?.success) loadSubjects(semester);
//     else alert(res?.message || "Assignment failed");
//   };

//   const removeAssignment = async (assignmentId) => {
//     if (!window.confirm("Remove this assignment?")) return;
//     const res = await fetchDataFromApi(`/api/hod/remove-assignment/${assignmentId}`);
//     if (res?.success) loadSubjects(semester);
//     else alert(res?.message || "Remove failed");
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-3xl font-bold">Manage Faculty Assignments</h2>
//         <div className="flex items-center gap-4">
//   {/* Year dropdown */}
//   <select
//     value={selectedYear}
//     onChange={(e) => setSelectedYear(Number(e.target.value))}
//     className="border rounded px-4 py-2 min-w-[110px]"
//   >
//     {years.map((yr) => (
//       <option key={yr} value={yr}>
//         {yr}
//       </option>
//     ))}
//   </select>

//   {/* Session part dropdown */}
//   <select
//     value={selectedPart}
//     onChange={(e) => setSelectedPart(e.target.value)}
//     className="border rounded px-4 py-2"
//   >
//     {sessionParts.map((opt) => (
//       <option key={opt.value} value={opt.value}>
//         {opt.label}
//       </option>
//     ))}
//   </select>

//   {/* Optional: show current computed value */}
//   <span className="text-sm text-gray-500">
//     Session: <strong>{session}</strong>
//   </span>

//   <select
//     value={semester}
//     onChange={(e) => setSemester(Number(e.target.value))}
//     className="border rounded px-4 py-2"
//   >
//     {semesters.map((s) => (
//       <option key={s} value={s}>
//         Semester {s}
//       </option>
//     ))}
//   </select>

//   <button
//     onClick={() => setShowAddModal(true)}
//     className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
//   >
//     + Add Subject
//   </button>
// </div>
//       </div>

//       {loading ? (
//         <div className="text-center py-10">Loading subjects...</div>
//       ) : (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {faculties.map((faculty) => {
//             const assigned = [];
//             const available = [];
//             subjects.forEach((sub) => {
//               sections.forEach((sec) => {
//                 const info = sub.sections?.[sec] || { assigned: false };
//                 if (info.assigned && info.facultyName === faculty.name) {
//                   assigned.push({ ...sub, section: sec, assignmentId: info.assignmentId });
//                 } else if (!info.assigned) {
//                   available.push({ ...sub, section: sec });
//                 }
//               });
//             });

//             return (
//               <div key={faculty._id} className="bg-white border rounded-xl shadow-sm p-5">
//                 <h3 className="text-xl font-semibold mb-4">{faculty.name}</h3>

//                 <div className="mb-6">
//                   <p className="text-green-700 font-medium mb-2">Assigned Subjects</p>
//                   {assigned.length === 0 ? (
//                     <p className="text-sm text-gray-500">None yet</p>
//                   ) : (
//                     assigned.map((item) => (
//                       <div
//                         key={item.assignmentId}
//                         className="flex justify-between items-center bg-green-50 border border-green-200 rounded p-3 mb-2"
//                       >
//                         <div>
//                           <div className="font-medium">{item.subjectName}</div>
//                           <div className="text-sm text-gray-600">{item.subjectCode} • Sec {item.section}</div>
//                         </div>
//                         <button
//                           onClick={() => removeAssignment(item.assignmentId)}
//                           className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </div>

//                 <div>
//                   <p className="text-blue-700 font-medium mb-2">Available to Assign</p>
//                   {available.length === 0 ? (
//                     <p className="text-sm text-gray-500">No available subjects</p>
//                   ) : (
//                     available.map((item, idx) => (
//                       <div
//                         key={`${item.subjectCode}-${item.section}-${idx}`}
//                         className="flex justify-between items-center border rounded p-3 mb-2 hover:bg-gray-50"
//                       >
//                         <div>
//                           <div>{item.subjectName}</div>
//                           <div className="text-sm text-gray-500">{item.subjectCode} • Sec {item.section}</div>
//                         </div>
//                         <button
//                           onClick={() => assignSubject(item, item.section, faculty._id)}
//                           className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded"
//                         >
//                           Assign
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Add Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-xl p-6 w-full max-w-md">
//             <h3 className="text-xl font-bold mb-4">Add New Subject</h3>
//             <input
//               className="w-full border rounded px-3 py-2 mb-3"
//               placeholder="Subject Name"
//               value={newSubjectName}
//               onChange={(e) => setNewSubjectName(e.target.value)}
//             />
//             <input
//               className="w-full border rounded px-3 py-2 mb-4"
//               placeholder="Subject Code"
//               value={newSubjectCode}
//               onChange={(e) => setNewSubjectCode(e.target.value)}
//             />
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowAddModal(false)}
//                 className="px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddSubject}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//               >
//                 Add Subject
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageFacultyAssignments;