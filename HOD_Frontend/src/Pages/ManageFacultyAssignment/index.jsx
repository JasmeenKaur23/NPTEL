// import React, { useContext, useEffect, useState } from "react";
// import { deleteData, fetchDataFromApi, postData } from "../../utils/api";
// import { MyContext } from "../../App.jsx";
// import { 
//   Users, 
//   Plus, 
//   Trash2, 
//   ChevronRight, 
//   BookOpen, 
//   Calendar,
//   UserPlus
// } from "lucide-react";
// import { Dialog, Slide } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
// const sections = ["A", "B", "C"];

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });

// const ManageFacultyAssignments = () => {
//   const context = useContext(MyContext);
//   const [semester, setSemester] = useState(1);
//   const [faculties, setFaculties] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [openFaculty, setOpenFaculty] = useState(null);

//   // Modal State
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newSubjectName, setNewSubjectName] = useState("");
//   const [newSubjectCode, setNewSubjectCode] = useState("");

//   // Session Logic
//   const currentYear = new Date().getFullYear();
//   const currentMonth = new Date().getMonth() + 1;
//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";
//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);
// const navigate = useNavigate();
//   const session = selectedHalf === "odd"
//     ? `${currentYear}-01_${currentYear}-06`
//     : `${currentYear}-07_${currentYear}-12`;

//   useEffect(() => {
//     loadFaculties();
//   }, []);

//   useEffect(() => {
//     loadSubjects(semester, session);
//   }, [semester, session]);

//   const loadFaculties = async () => {
//     const res = await fetchDataFromApi("/api/hod/all-faculties");
//     if (res?.success) setFaculties(res.data || []);
//   };

//   const loadSubjects = async (sem, sess) => {
//     setLoading(true);
//     try {
//       const subjectMap = {};
//       for (const sec of sections) {
//         const res = await fetchDataFromApi(
//           `/api/hod/subjects-with-assignment/${sem}/${sec}?session=${encodeURIComponent(sess)}`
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
//               ? { assigned: true, facultyName: sub.facultyName, assignmentId: sub.assignmentId }
//               : { assigned: false };
//           });
//         }
//       }
//       setSubjects(Object.values(subjectMap));
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//  // Update this function in ManageFacultyAssignments
// const handleAddSubject = async () => {
//   if (!newSubjectName.trim() || !newSubjectCode.trim()) {
//     alert("Please fill subject name and code");
//     return;
//   }

//   const res = await postData("/api/hod/create-subject", {
//     semester,
//     subjectName: newSubjectName.trim(),
//     subjectCode: newSubjectCode.trim(),
//     session, // <--- ADD THIS LINE HERE
//   });

//   if (res?.success) {
//     alert("Subject added successfully");
//     setShowAddModal(false);
//     setNewSubjectName("");
//     setNewSubjectCode("");
//     loadSubjects(semester, session); // Pass session here too for refresh
//   } else {
//     alert(res?.message || "Failed to add subject");
//   }
// };

//   const assignSubject = async (subject, section, facultyId) => {
//     const res = await postData("/api/hod/assign-subject", {
//       facultyId, semester, section,
//       subject: subject.subjectName,
//       subjectCode: subject.subjectCode,
//       session,
//     });
//     if (res?.success) {
//       context?.openAlertBox("success", "Successfully Assigned");
//       loadSubjects(semester, session);
//     }
//   };

//   const removeAssignment = async (assignmentId) => {
//     if (!window.confirm("Remove this assignment?")) return;
//     const res = await deleteData(`/api/hod/remove-assignment/${assignmentId}`);
//     if (res?.success) {
//       context?.openAlertBox("success", "Assignment Removed");
//       loadSubjects(semester, session);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8F9FB] text-[#1A1C1E] p-4 md:p-10 font-sans">
//       <div className="max-w-7xl mx-auto">
//         {/* HEADER */}
//         <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
//           <div className="flex items-center gap-5">
//             <div className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
//               <UserPlus size={28} />
//             </div>
//             <div>
//               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Faculty Assignments</h1>
//               <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">HOD Control Center • {currentYear}</p>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center gap-4">
//              <button 
//     onClick={() => navigate("/hod/create-faculty")}
//     className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 rounded-2xl text-xs font-black text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-500/20"
//   >
//     <Users size={16} /> Add Faculty
//   </button>
//             <button 
//               onClick={() => setShowAddModal(true)}
//               className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 rounded-2xl text-xs font-black text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/20"
//             >
//               <Plus size={16} /> Add Subject
//             </button>

//             <div className="flex items-center gap-1 bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
//               <ToggleTab active={selectedHalf === "odd"} onClick={() => setSelectedHalf("odd")} label="Jan – Jun" />
//               <ToggleTab active={selectedHalf === "even"} onClick={() => setSelectedHalf("even")} label="Jul – Dec" />
//             </div>
//           </div>
//         </header>

//         {/* SEMESTER STRIP */}
//         <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-8 no-scrollbar">
//           {semesters.map((s) => (
//             <button
//               key={s}
//               onClick={() => setSemester(s)}
//               className={`flex-shrink-0 px-6 py-3 rounded-2xl font-black text-sm transition-all border ${
//                 semester === s 
//                 ? "bg-slate-900 text-white border-slate-900 shadow-lg" 
//                 : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"
//               }`}
//             >
//               Semester {s}
//             </button>
//           ))}
//         </div>

//         {/* FACULTY GRID */}
//         {loading ? (
//           <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Fetching assignment data...</div>
//         ) : (
//           <div className="space-y-4">
//             {faculties.map((faculty) => {
//               const assigned = [];
//               const available = [];
//               subjects.forEach((sub) => {
//                 sections.forEach((sec) => {
//                   const info = sub.sections?.[sec] || { assigned: false };
//                   if (info.assigned && info.facultyName === faculty.name) {
//                     assigned.push({ ...sub, section: sec, assignmentId: info.assignmentId });
//                   } else if (!info.assigned) {
//                     available.push({ ...sub, section: sec });
//                   }
//                 });
//               });

//               return (
//                 <div key={faculty._id} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden transition-all hover:shadow-sm">
//                   <button 
//                     onClick={() => setOpenFaculty(openFaculty === faculty._id ? null : faculty._id)}
//                     className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm">
//                         {faculty.name.charAt(0)}
//                       </div>
//                       <div className="text-left">
//                         <span className="block text-lg font-black text-slate-800">{faculty.name}</span>
//                         <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{assigned.length} Subjects Assigned</span>
//                       </div>
//                     </div>
//                     <ChevronRight 
//                       size={20} 
//                       className={`text-slate-300 transition-transform ${openFaculty === faculty._id ? "rotate-90 text-indigo-600" : ""}`} 
//                     />
//                   </button>

//                   {openFaculty === faculty._id && (
//                     <div className="p-8 bg-[#FCFDFF] border-t border-slate-50">
//                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        
//                         {/* LEFT: CURRENTLY ASSIGNED */}
//                         <div>
//                           <p className="text-[11px] font-black text-emerald-500 uppercase tracking-widest mb-6 flex items-center gap-2">
//                             <BookOpen size={14} /> Current Load
//                           </p>
//                           <div className="space-y-3">
//                             {assigned.length === 0 ? (
//                               <div className="py-10 border-2 border-dashed border-slate-100 rounded-3xl text-center text-slate-300 text-xs font-bold">No subjects assigned</div>
//                             ) : (
//                               assigned.map((item) => (
//                                 <div key={item.assignmentId} className="flex justify-between items-center bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
//                                   <div>
//                                     <div className="text-sm font-black text-slate-800">{item.subjectName}</div>
//                                     <div className="text-[10px] font-bold text-slate-400 uppercase">Sec {item.section} • {item.subjectCode}</div>
//                                   </div>
//                                   <button 
//                                     onClick={() => removeAssignment(item.assignmentId)}
//                                     className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
//                                   >
//                                     <Trash2 size={18} />
//                                   </button>
//                                 </div>
//                               ))
//                             )}
//                           </div>
//                         </div>

//                         {/* RIGHT: AVAILABLE TO ASSIGN */}
//                         <div>
//                           <p className="text-[11px] font-black text-indigo-500 uppercase tracking-widest mb-6 flex items-center gap-2">
//                             <Plus size={14} /> Assign New
//                           </p>
//                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                             {available.map((item, idx) => (
//                               <button 
//                                 key={idx}
//                                 onClick={() => assignSubject(item, item.section, faculty._id)}
//                                 className="text-left bg-white border border-slate-200 p-4 rounded-2xl hover:border-indigo-500 transition-all group"
//                               >
//                                 <div className="text-xs font-black text-slate-700 group-hover:text-indigo-600 transition-colors">{item.subjectName}</div>
//                                 <div className="flex justify-between items-center mt-2">
//                                   <span className="text-[9px] font-bold text-slate-400 uppercase">Sec {item.section}</span>
//                                   <div className="h-6 w-6 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
//                                     <Plus size={12} />
//                                   </div>
//                                 </div>
//                               </button>
//                             ))}
//                           </div>
//                         </div>

//                       </div>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* ADD SUBJECT MODAL */}
//       <Dialog open={showAddModal} onClose={() => setShowAddModal(false)} TransitionComponent={Transition}>
//         <div className="p-8 bg-white max-w-sm">
//           <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">New Subject</h2>
//           <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">Semester {semester} Entry</p>
          
//           <div className="space-y-4 mb-8">
//             <div>
//               <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block ml-1">Subject Name</label>
//               <input 
//                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
//                 placeholder="e.g. Data Structures"
//                 value={newSubjectName}
//                 onChange={(e) => setNewSubjectName(e.target.value)}
//               />
//             </div>
//             <div>
//               <label className="text-[10px] font-black uppercase text-slate-400 mb-1 block ml-1">Subject Code</label>
//               <input 
//                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
//                 placeholder="e.g. CS-401"
//                 value={newSubjectCode}
//                 onChange={(e) => setNewSubjectCode(e.target.value)}
//               />
//             </div>
//           </div>

//           <div className="flex gap-3">
//             <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 rounded-2xl text-[10px] font-black uppercase text-slate-400 hover:bg-slate-50">Cancel</button>
//             <button onClick={handleAddSubject} className="flex-1 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-indigo-500/20">Create</button>
//           </div>
//         </div>
//       </Dialog>
//     </div>
//   );
// };

// /* Sub Component for Toggle */
// const ToggleTab = ({ active, onClick, label }) => (
//   <button 
//     onClick={onClick}
//     className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
//   >
//     {label}
//   </button>
// );

// export default ManageFacultyAssignments;
import React, { useContext, useEffect, useState } from "react";
import { deleteData, fetchDataFromApi, postData } from "../../utils/api";
import { MyContext } from "../../App.jsx";
import { 
  Plus, 
  Trash2, 
  ChevronRight, 
  BookOpen,
  Users,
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
  const [expandedSubject, setExpandedSubject] = useState(null);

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
                sections: {}, // will store assignment info per section
              };
            }
            subjectMap[key].sections[sec] = sub.assigned
              ? { 
                  assigned: true, 
                  facultyName: sub.facultyName, 
                  facultyId: sub.facultyId,
                  assignmentId: sub.assignmentId 
                }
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

  const handleAddSubject = async () => {
    if (!newSubjectName.trim() || !newSubjectCode.trim()) {
      alert("Please fill subject name and code");
      return;
    }

    const res = await postData("/api/hod/create-subject", {
      semester,
      subjectName: newSubjectName.trim(),
      subjectCode: newSubjectCode.trim(),
      session,
    });

    if (res?.success) {
      alert("Subject added successfully");
      setShowAddModal(false);
      setNewSubjectName("");
      setNewSubjectCode("");
      loadSubjects(semester, session);
    } else {
      alert(res?.message || "Failed to add subject");
    }
  };

  const assignSubject = async (subjectCode, section, facultyId) => {
    const subject = subjects.find(s => s.subjectCode === subjectCode);
    if (!subject || !facultyId) return;

    const res = await postData("/api/hod/assign-subject", {
      facultyId,
      semester,
      section,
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

        {/* SUBJECT-ORIENTED LIST */}
        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold animate-pulse">Fetching subjects...</div>
        ) : subjects.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-bold">No subjects created for this semester yet.</div>
        ) : (
          <div className="space-y-6">
            {subjects.map((subject) => {
              const assignedSections = sections.filter(sec => subject.sections[sec]?.assigned);
              const unassignedSections = sections.filter(sec => !subject.sections[sec]?.assigned);

              return (
                <div key={subject.subjectCode} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden">
                  <button 
                    onClick={() => setExpandedSubject(expandedSubject === subject.subjectCode ? null : subject.subjectCode)}
                    className="w-full flex items-center justify-between p-6 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xl">
                        📘
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-black text-slate-900">{subject.subjectName}</div>
                        <div className="text-sm text-slate-500 font-medium">{subject.subjectCode}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                        {assignedSections.length}/{sections.length} Assigned
                      </span>
                      <ChevronRight 
                        size={22} 
                        className={`text-slate-400 transition-transform ${expandedSubject === subject.subjectCode ? "rotate-90" : ""}`} 
                      />
                    </div>
                  </button>

                  {expandedSubject === subject.subjectCode && (
                    <div className="p-8 bg-[#FCFDFF] border-t">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                        {/* ASSIGNED SECTIONS */}
                        <div>
                          <p className="text-[11px] font-black text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <BookOpen size={15} /> ASSIGNED SECTIONS
                          </p>
                          {assignedSections.length === 0 ? (
                            <div className="py-8 border-2 border-dashed border-slate-100 rounded-3xl text-center text-slate-400 text-sm">
                              No sections assigned yet
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {assignedSections.map((sec) => {
                                const info = subject.sections[sec];
                                return (
                                  <div key={sec} className="flex justify-between items-center bg-white border border-slate-100 p-5 rounded-2xl">
                                    <div>
                                      <div className="font-bold text-slate-800">Section {sec}</div>
                                      <div className="text-sm text-emerald-700 font-medium">{info.facultyName}</div>
                                    </div>
                                    <button 
                                      onClick={() => removeAssignment(info.assignmentId)}
                                      className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                      <Trash2 size={20} />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* UNASSIGNED SECTIONS */}
                        <div>
                          <p className="text-[11px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Plus size={15} /> UNASSIGNED SECTIONS
                          </p>
                          {unassignedSections.length === 0 ? (
                            <div className="py-8 border-2 border-dashed border-slate-100 rounded-3xl text-center text-slate-400 text-sm">
                              All sections are assigned
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {unassignedSections.map((sec) => (
                                <div key={sec} className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
                                  <div className="font-medium">Section {sec}</div>
                                  <select 
                                    onChange={(e) => assignSubject(subject.subjectCode, sec, e.target.value)}
                                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    defaultValue=""
                                  >
                                    <option value="" disabled>Assign Faculty</option>
                                    {faculties.map((f) => (
                                      <option key={f._id} value={f._id}>
                                        {f.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              ))}
                            </div>
                          )}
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

      {/* ADD SUBJECT MODAL - Unchanged */}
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

/* Toggle Tab Component */
const ToggleTab = ({ active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${active ? "bg-slate-900 text-white shadow-md" : "text-slate-400 hover:text-slate-600"}`}
  >
    {label}
  </button>
);

export default ManageFacultyAssignments;