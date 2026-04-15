// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi, postData, deleteData } from "../../utils/api";

// const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
// const sections = ["A", "B", "C"];

// const ViewClasses = () => {
//   const [openSemester, setOpenSemester] = useState(null);
//   const [subjectsBySem, setSubjectsBySem] = useState({});
//   const [faculties, setFaculties] = useState([]);

//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [facultyId, setFacultyId] = useState("");
//   const [assignSection, setAssignSection] = useState("");

//   // const [sessionType, setSessionType] = useState("Jan-Jun");
//   // const [year, setYear] = useState(new Date().getFullYear());

//   const [showModal, setShowModal] = useState(false);

//   const [showAddSubjectModal, setShowAddSubjectModal] = useState(false);
//   const [newSubjectName, setNewSubjectName] = useState("");
//   const [newSubjectCode, setNewSubjectCode] = useState("");

//   const [sessions, setSessions] = useState([]);
//   const [selectedSession, setSelectedSession] = useState("");
// useEffect(() => {
//   const loadSessions = async () => {
//     const res = await fetchDataFromApi("/api/hod/results/sessions");

//     if (res?.success && res.data.length > 0) {
//       setSessions(res.data);
//       setSelectedSession(res.data[res.data.length - 1]);
//     } else {
//       // fallback (VERY IMPORTANT)
//       const currentYear = new Date().getFullYear();

//       const fallback = [];
//       for (let y = 2026; y <= currentYear + 5; y++) {
//         fallback.push(`${y}-01_${y}-06`);
//         fallback.push(`${y}-07_${y}-12`);
//       }

//       setSessions(fallback);
//       setSelectedSession(fallback[fallback.length - 1]);
//     }
//   };

//   loadSessions();
// }, []);
//   // LOAD FACULTIES
//   useEffect(() => {
//     const loadFaculties = async () => {
//       const res = await fetchDataFromApi("/api/hod/all-faculties");
//       if (res?.success) setFaculties(res.data);
//     };
//     loadFaculties();
//   }, []);

//   // LOAD SUBJECTS
//   const loadSubjects = async (sem) => {
//     try {
//       const allSubjects = {};

//       for (let sec of sections) {
//         const res = await fetchDataFromApi(
//           `/api/hod/subjects-with-assignment/${sem}/${sec}?session=${selectedSession}`,
//         );

//         if (res?.success) {
//           res.data.forEach((sub) => {
//             const key = sub.subjectCode;

//             if (!allSubjects[key]) {
//               allSubjects[key] = {
//                 subjectName: sub.subjectName,
//                 subjectCode: sub.subjectCode,
//                 sections: {},
//               };
//             }

//             allSubjects[key].sections[sec] = sub.assigned
//               ? {
//                   assigned: true,
//                   facultyName: sub.facultyName,
//                   assignmentId: sub.assignmentId,
//                 }
//               : { assigned: false };
//           });
//         }
//       }

//       setSubjectsBySem((prev) => ({
//         ...prev,
//         [sem]: Object.values(allSubjects),
//       }));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     if (openSemester && selectedSession) {
//       loadSubjects(openSemester);
//     }
//   }, [selectedSession]);

//   const openSemesterPanel = (sem) => {
//     if (openSemester === sem) return setOpenSemester(null);
//     setOpenSemester(sem);
//     loadSubjects(sem);
//   };

//   const openAssignModal = (subject, section) => {
//     setSelectedSubject(subject);
//     setAssignSection(section);
//     setShowModal(true);
//   };

//   const handleAssign = async () => {
//     if (!facultyId) return alert("Select faculty");

//     const res = await postData("/api/hod/assign-subject", {
//       facultyId,
//       semester: openSemester,
//       section: assignSection,
//       subject: selectedSubject.subjectName,
//       subjectCode: selectedSubject.subjectCode,
//       session: selectedSession,
//     });

//     if (res?.success) {
//       alert("Assigned successfully");
//       setShowModal(false);
//       loadSubjects(openSemester);
//     }
//   };

//   const handleRemove = async (id) => {
//     if (!window.confirm("Remove assignment?")) return;

//     const res = await deleteData(`/api/hod/remove-assignment/${id}`);
//     if (res?.success) {
//       alert("Removed");
//       loadSubjects(openSemester);
//     }
//   };

//   const handleAddSubject = async () => {
//     if (!newSubjectName || !newSubjectCode) {
//       return alert("Fill all fields");
//     }

//     try {
//       const res = await postData("/api/hod/create-subject", {
//         semester: openSemester,
//         subjectName: newSubjectName.trim(),
//         subjectCode: newSubjectCode.trim().toUpperCase(),
//         session: selectedSession, // ✅ FIXED
//       });
//       if (res?.success) {
//         alert("Subject added");
//         setShowAddSubjectModal(false);
//         loadSubjects(openSemester);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };
//   useEffect(() => {
//     if (openSemester && selectedSession) {
//       loadSubjects(openSemester);
//     }
//   }, [selectedSession]);
//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">View Classes</h2>

//       {/* SESSION CONTROLS */}
//       <div className="flex gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border w-fit">
//         <select
//           value={selectedSession}
//           onChange={(e) => setSelectedSession(e.target.value)}
//           className="border px-3 py-2 rounded-md"
//         >
//           {sessions.map((s) => (
//             <option key={s} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>
//       </div>

//       {semesters.map((sem) => {
//         const isOpen = openSemester === sem;

//         return (
//           <div
//             key={sem}
//             className="border rounded-lg mb-4 overflow-hidden shadow-sm"
//           >
//             {/* HEADER */}
//             <div
//               onClick={() => openSemesterPanel(sem)}
//               className="cursor-pointer bg-gray-100 hover:bg-gray-200 transition p-4 flex justify-between items-center font-semibold"
//             >
//               <span className="text-gray-700">Semester {sem}</span>
//               <span className="text-gray-600">{isOpen ? "▲" : "▼"}</span>
//             </div>

//             {isOpen && (
//               <div className="p-5 bg-gray-50">
//                 {/* ADD SUBJECT */}
//                 <div className="flex justify-end mb-5">
//                   <button
//                     onClick={() => setShowAddSubjectModal(true)}
//                     className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-md text-sm shadow"
//                   >
//                     + Add Subject
//                   </button>
//                 </div>

//                 {/* SUBJECT GRID */}
//                 <div className="grid md:grid-cols-3 gap-5">
//                   {(subjectsBySem[sem] || []).map((sub) => (
//                     <div
//                       key={sub.subjectCode}
//                       className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
//                     >
//                       <p className="font-semibold text-gray-800">
//                         {sub.subjectName}
//                       </p>
//                       <p className="text-xs text-gray-500 mb-3">
//                         {sub.subjectCode}
//                       </p>

//                       {sections.map((sec) => {
//                         const a = sub.sections?.[sec];

//                         return (
//                           <div
//                             key={sec}
//                             className="flex justify-between items-center border rounded-md px-3 py-2 mb-2 bg-gray-50"
//                           >
//                             <div>
//                               <p className="text-sm font-medium text-gray-700">
//                                 Section {sec}
//                               </p>

//                               <p
//                                 className={`text-xs ${
//                                   a?.assigned
//                                     ? "text-green-600"
//                                     : "text-gray-400"
//                                 }`}
//                               >
//                                 {a?.assigned
//                                   ? `Assigned to ${a.facultyName}`
//                                   : "Not Assigned"}
//                               </p>
//                             </div>

//                             {a?.assigned ? (
//                               <button
//                                 onClick={() => handleRemove(a.assignmentId)}
//                                 className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
//                               >
//                                 Remove
//                               </button>
//                             ) : (
//                               <button
//                                 onClick={() => openAssignModal(sub, sec)}
//                                 className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
//                               >
//                                 Assign
//                               </button>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   ))}
//                 </div>

//                 {(subjectsBySem[sem] || []).length === 0 && (
//                   <div className="text-center py-10 text-gray-400">
//                     No subjects available for this semester
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         );
//       })}

//       {/* ASSIGN MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg w-[380px] shadow-lg">
//             <h3 className="text-lg font-semibold mb-4 text-gray-800">
//               Assign Subject
//             </h3>

//             <select
//               onChange={(e) => setFacultyId(e.target.value)}
//               value={facultyId}
//               className="border p-2 w-full mb-4 rounded-md focus:ring-2 focus:ring-green-500"
//             >
//               <option value="">Select Faculty</option>
//               {faculties.map((f) => (
//                 <option key={f._id} value={f._id}>
//                   {f.name}
//                 </option>
//               ))}
//             </select>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="border px-3 py-1 rounded-md"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAssign}
//                 className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md"
//               >
//                 Assign
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ADD SUBJECT MODAL */}
//       {showAddSubjectModal && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg w-[400px] shadow-lg">
//             <h3 className="text-lg font-semibold mb-4 text-gray-800">
//               Add New Subject
//             </h3>

//             <input
//               placeholder="Subject Name"
//               value={newSubjectName}
//               onChange={(e) => setNewSubjectName(e.target.value)}
//               className="border p-2 w-full mb-3 rounded-md focus:ring-2 focus:ring-blue-500"
//             />

//             <input
//               placeholder="Subject Code"
//               value={newSubjectCode}
//               onChange={(e) => setNewSubjectCode(e.target.value)}
//               className="border p-2 w-full mb-5 rounded-md focus:ring-2 focus:ring-blue-500"
//             />

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowAddSubjectModal(false)}
//                 className="border px-3 py-1 rounded-md"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddSubject}
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md"
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ViewClasses;
import React, { useEffect, useState } from "react";
import { fetchDataFromApi, postData, deleteData } from "../../utils/api";

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
const sections = ["A", "B", "C"];

const ViewClasses = () => {
  const [openSemester, setOpenSemester] = useState(null);
  const [subjectsBySem, setSubjectsBySem] = useState({});
  const [faculties, setFaculties] = useState([]);

  const [selectedSubject, setSelectedSubject] = useState(null);
  const [facultyId, setFacultyId] = useState("");
  const [assignSection, setAssignSection] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [showAddSubjectModal, setShowAddSubjectModal] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [newSubjectCode, setNewSubjectCode] = useState("");

  // ---------------- SESSION HANDLING ----------------
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const startYear = 2026;
  const futureYears = 8;

  const years = Array.from(
    { length: currentYear - startYear + futureYears + 1 },
    (_, i) => startYear + i,
  );

  const defaultHalf = currentMonth <= 6 ? "odd" : "even";

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

  const getSession = (year, half) =>
    half === "odd" ? `${year}-01_${year}-06` : `${year}-07_${year}-12`;

  const selectedSession = getSession(selectedYear, selectedHalf);

  // ---------------- LOAD FACULTIES ----------------
  useEffect(() => {
    const loadFaculties = async () => {
      const res = await fetchDataFromApi("/api/hod/all-faculties");
      if (res?.success) setFaculties(res.data);
    };
    loadFaculties();
  }, []);

  // ---------------- LOAD SUBJECTS ----------------
  const loadSubjects = async (sem) => {
    try {
      const allSubjects = {};
      for (let sec of sections) {
        const res = await fetchDataFromApi(
          `/api/hod/subjects-with-assignment/${sem}/${sec}?session=${selectedSession}`,
        );

        if (res?.success) {
          res.data.forEach((sub) => {
            const key = sub.subjectCode;
            if (!allSubjects[key]) {
              allSubjects[key] = {
                subjectName: sub.subjectName,
                subjectCode: sub.subjectCode,
                sections: {},
              };
            }
            allSubjects[key].sections[sec] = sub.assigned
              ? {
                  assigned: true,
                  facultyName: sub.facultyName,
                  assignmentId: sub.assignmentId,
                }
              : { assigned: false };
          });
        }
      }

      setSubjectsBySem((prev) => ({
        ...prev,
        [sem]: Object.values(allSubjects),
      }));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (openSemester) loadSubjects(openSemester);
  }, [openSemester, selectedSession]);

  // ---------------- ASSIGN / REMOVE ----------------
  const openAssignModal = (subject, section) => {
    setSelectedSubject(subject);
    setAssignSection(section);
    setShowModal(true);
  };

  const handleAssign = async () => {
    if (!facultyId) return alert("Select faculty");

    const res = await postData("/api/hod/assign-subject", {
      facultyId,
      semester: openSemester,
      section: assignSection,
      subject: selectedSubject.subjectName,
      subjectCode: selectedSubject.subjectCode,
      session: selectedSession,
    });

    if (res?.success) {
      alert("Assigned successfully");
      setShowModal(false);
      loadSubjects(openSemester);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove assignment?")) return;

    const res = await deleteData(`/api/hod/remove-assignment/${id}`);
    if (res?.success) {
      alert("Removed");
      loadSubjects(openSemester);
    }
  };

  const handleAddSubject = async () => {
    if (!newSubjectName || !newSubjectCode) return alert("Fill all fields");

    const res = await postData("/api/hod/create-subject", {
      semester: openSemester,
      subjectName: newSubjectName.trim(),
      subjectCode: newSubjectCode.trim().toUpperCase(),
      session: selectedSession,
    });

    if (res?.success) {
      alert("Subject added");
      setShowAddSubjectModal(false);
      loadSubjects(openSemester);
    }
  };

  // ---------------- SEMESTER TOGGLE ----------------
  const toggleSemester = (sem) => {
    setOpenSemester(openSemester === sem ? null : sem);
  };

  // ---------------- UI ----------------
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">View Classes</h2>

      {/* SESSION SELECT */}
      <div className="flex gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border w-fit">
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="border px-3 py-2 rounded-md"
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
          className="border px-3 py-2 rounded-md"
        >
          <option value="odd">Jan–Jun</option>
          <option value="even">Jul–Dec</option>
        </select>

        <span className="font-semibold ml-2">Session: {selectedSession}</span>
      </div>

      {/* SEMESTERS */}
      {semesters.map((sem) => {
        const isOpen = openSemester === sem;
        return (
          <div
            key={sem}
            className="border rounded-lg mb-4 overflow-hidden shadow-sm"
          >
            <div
              onClick={() => toggleSemester(sem)}
              className="cursor-pointer bg-gray-100 hover:bg-gray-200 transition p-4 flex justify-between items-center font-semibold"
            >
              <span className="text-gray-700">Semester {sem}</span>
              <span className="text-gray-600">{isOpen ? "▲" : "▼"}</span>
            </div>

            {isOpen && (
              <div className="p-5 bg-gray-50">
                {/* ADD SUBJECT */}
                <div className="flex justify-end mb-5">
                  <button
                    onClick={() => setShowAddSubjectModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow"
                  >
                    + Add Subject
                  </button>
                </div>

                {/* SUBJECT GRID */}
                <div className="grid md:grid-cols-3 gap-5">
                  {(subjectsBySem[sem] || []).map((sub) => (
                    <div
                      key={sub.subjectCode}
                      className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
                    >
                      <p className="font-semibold text-gray-800">
                        {sub.subjectName}
                      </p>
                      <p className="text-xs text-gray-500 mb-3">
                        {sub.subjectCode}
                      </p>

                      {sections.map((sec) => {
                        const a = sub.sections?.[sec];
                        return (
                          <div
                            key={sec}
                            className="flex justify-between items-center border rounded-md px-3 py-2 mb-2 bg-gray-50"
                          >
                            <div>
                              <p className="text-sm font-medium text-gray-700">
                                Section {sec}
                              </p>
                              <p
                                className={`text-xs ${a?.assigned ? "text-green-600" : "text-gray-400"}`}
                              >
                                {a?.assigned
                                  ? `Assigned to ${a.facultyName}`
                                  : "Not Assigned"}
                              </p>
                            </div>

                            {a?.assigned ? (
                              <button
                                onClick={() => handleRemove(a.assignmentId)}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                              >
                                Remove
                              </button>
                            ) : (
                              <button
                                onClick={() => openAssignModal(sub, sec)}
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
                              >
                                Assign
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {(subjectsBySem[sem] || []).length === 0 && (
                  <div className="text-center py-10 text-gray-400">
                    No subjects available for this semester
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* ASSIGN MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[380px] shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Assign Subject
            </h3>
            <select
              onChange={(e) => setFacultyId(e.target.value)}
              value={facultyId}
              className="border p-2 w-full mb-4 rounded-md focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Faculty</option>
              {faculties.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.name}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="border px-3 py-1 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleAssign}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD SUBJECT MODAL */}
      {showAddSubjectModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[400px] shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Add New Subject
            </h3>
            <input
              placeholder="Subject Name"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              className="border p-2 w-full mb-3 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Subject Code"
              value={newSubjectCode}
              onChange={(e) => setNewSubjectCode(e.target.value)}
              className="border p-2 w-full mb-5 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowAddSubjectModal(false)}
                className="border px-3 py-1 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubject}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewClasses;
