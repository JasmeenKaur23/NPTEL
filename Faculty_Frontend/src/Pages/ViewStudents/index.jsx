// import React, { useEffect, useState } from "react";
// import { deleteData, fetchDataFromApi } from "../../utils/api";
// import { useNavigate } from "react-router-dom";

// const ViewStudents = () => {
//   const [students, setStudents] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [classId, setClassId] = useState("");
//   const [loading, setLoading] = useState(false);
// const currentYear = new Date().getFullYear();
// const [subjects, setSubjects] = useState([]);
// const [subjectId, setSubjectId] = useState("");
// useEffect(() => {
//   if (!classId) return;

//   const selectedClass = classes.find(c => c._id === classId);

//   if (selectedClass?.semester === 8) {
//     setSubjects(
//       classes.filter(
//         c =>
//           c.semester === 8 &&
//           c.section === selectedClass.section
//       )
//     );
//   } else {
//     setSubjects([]);
//     setSubjectId("");
//   }
// }, [classId]);

// const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

// const [selectedYear, setSelectedYear] = useState(currentYear);
// const [selectedHalf, setSelectedHalf] = useState("odd");

// const session =
//   selectedHalf === "odd"
//     ? `${selectedYear}-01_${selectedYear}-06`
//     : `${selectedYear}-07_${selectedYear}-12`;
//   // fetch classes
//   // const fetchClasses = async () => {
//   //   const result = await fetchDataFromApi("/api/faculty/view-classes");

//   //   if (result?.success) {
//   //     setClasses(result.data || []);
//   //   }
//   // };
// const loadClasses = async () => {
//   const res = await fetchDataFromApi(
//     `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//   );
//   if (res?.success) setClasses(res.data || []);
// };
// const navigate=useNavigate()

// useEffect(() => {
//   loadClasses();
// }, [session]);
//   // fetch students
//   const fetchStudents = async (selectedClassId = "", selectedSubjectId = "") => {
//   let url = `/api/faculty/view-students?classId=${selectedClassId}&session=${session}`;

//   if (selectedSubjectId) {
//     url += `&subjectId=${selectedSubjectId}`;
//   }

//   const result = await fetchDataFromApi(url);

//     if (result?.success) {
//       setStudents(result.data || []);
//     } else {
//       setStudents([]);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//   loadClasses();
//   fetchStudents(classId);
// }, [session]);

// const handleDeleteStudents = async () => {
//   if (!classId) {
//     alert("Please select a class first");
//     return;
//   }

//   const confirmDelete = window.confirm(
//     "Are you sure you want to delete ALL students of this class?"
//   );

//   if (!confirmDelete) return;

//   const res = await deleteData(`/api/faculty/delete-students/${classId}`);

//   if (res?.success) {
//     alert(res.message);
//     setStudents([]);
//   } else {
//     alert(res?.message || "Delete failed");
//   }
// };
//   // auto filter when dropdown changes
//   const handleClassChange = (e) => {
//     const value = e.target.value;
//     setClassId(value);
//     fetchStudents(value);
//   };

//   return (
//     <div style={{ padding: "30px", background: "#f5f6fa", minHeight: "100vh" }}>
//       <select
//   value={selectedYear}
//   onChange={(e) => setSelectedYear(Number(e.target.value))}
// >
//   {years.map((yr) => (
//     <option key={yr} value={yr}>{yr}</option>
//   ))}
// </select>

// <select
//   value={selectedHalf}
//   onChange={(e) => setSelectedHalf(e.target.value)}
// >
//   <option value="odd">Jan–Jun</option>
//   <option value="even">Jul–Dec</option>
// </select>

// <button
//   onClick={handleDeleteStudents}
//   style={{
//     padding: "8px 14px",
//     background: "#ff4757",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//   }}
// >
//   Delete Entire Class Students
// </button>
//       {/* CARD */}
//       <div
//         style={{
//           background: "#fff",
//           padding: "25px",
//           borderRadius: "10px",
//           boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
//         }}
//       >
//         <h2 style={{ marginBottom: "20px" }}>Students List</h2>

//         {/* FILTER */}
//         <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
//           <select
//             value={classId}
//             onChange={handleClassChange}
//             style={{
//               padding: "8px 12px",
//               borderRadius: "6px",
//               border: "1px solid #ccc",
//             }}
//           >
//             <option value="">All Classes</option>

//             {classes.map((c) => (
//               <option key={c._id} value={c._id}>
//                 {c.subject} - Sem {c.semester} - Sec {c.section}
//               </option>
//             ))}
//           </select>
//         </div>
// {subjects.length > 0 && (
//   <select
//     value={subjectId}
//     onChange={(e) => {
//       setSubjectId(e.target.value);
//       fetchStudents(classId, e.target.value);
//     }}
//   >
//     <option value="">All Subjects</option>
//     {subjects.map(s => (
//       <option key={s._id} value={s._id}>
//         {s.subject}
//       </option>
//     ))}
//   </select>
// )}
//         {/* TABLE */}
//         <div style={{ overflowX: "auto" }}>
//           <table
//             style={{
//               width: "100%",
//               borderCollapse: "collapse",
//               background: "#fff",
//             }}
//           >
//             <thead>
//               <tr style={{ background: "#f1f2f6" }}>
               
//                 <th style={th}>Roll No</th>
//                 <th style={th}>Name</th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
//                     Loading students...
//                   </td>
//                 </tr>
//               ) : students.length === 0 ? (
//                 <tr>
//                 <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
//   <div style={{ marginBottom: "10px", color: "#666" }}>
//     No students found
//   </div>

//   <button
//     onClick={() => {
//       // 👉 navigate to upload page
//      navigate( "/upload-students");
//     }}
//     style={{
//       padding: "8px 16px",
//       background: "#2ed573",
//       color: "#fff",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//     }}
//   >
//     Upload Students
//   </button>
// </td>
//                 </tr>
//               ) : (
//                 students.map((s) => (
//                   <tr key={s._id} style={{ borderBottom: "1px solid #eee" }}>
                   
//                     <td style={td}>{s.rollNo}</td>
//                   <td style={td}>{s.name}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// const th = {
//   padding: "12px",
//   textAlign: "left",
//   fontWeight: "600",
// };

// const td = {
//   padding: "12px",
// };

// export default ViewStudents;


import React, { useEffect, useState } from "react";
import { deleteData, fetchDataFromApi } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const ViewStudents = ({ classId: propClassId, session: propSession }) => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);        // only needed if no propClassId
  const [loading, setLoading] = useState(false);
  const [subjectId, setSubjectId] = useState("");
  const [subjects, setSubjects] = useState([]);

  const navigate = useNavigate();

  // Use passed session or fallback (but normally propSession will be passed)
  const session = propSession;

  // Fetch classes only if no classId is passed from parent (fallback mode)
  const loadClasses = async () => {
    if (propClassId) return; // No need to load classes if classId is already given

    const res = await fetchDataFromApi(
      `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
    );
    if (res?.success) setClasses(res.data || []);
  };

  // Main function to load students
  const fetchStudents = async (selectedClassId = propClassId, selectedSubjectId = "") => {
    if (!selectedClassId) return;

    setLoading(true);
    try {
      let url = `/api/faculty/view-students?classId=${selectedClassId}&session=${encodeURIComponent(session)}`;

      if (selectedSubjectId) {
        url += `&subjectId=${selectedSubjectId}`;
      }

      const result = await fetchDataFromApi(url);

      if (result?.success) {
        setStudents(result.data || []);
      } else {
        setStudents([]);
      }
    } catch (err) {
      console.error(err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  // Load data when component mounts or props change
  useEffect(() => {
    loadClasses();

    if (propClassId) {
      fetchStudents(propClassId);           // Auto load if classId passed
    }
  }, [propClassId, session]);

  // For semester 8 subject filtering (optional)
  useEffect(() => {
    if (!propClassId || !classes.length) return;

    const selectedClass = classes.find(c => c._id === propClassId);
    if (selectedClass?.semester === 8) {
      setSubjects(
        classes.filter(
          c => c.semester === 8 && c.section === selectedClass.section
        )
      );
    } else {
      setSubjects([]);
      setSubjectId("");
    }
  }, [propClassId, classes]);

  const handleDeleteStudents = async () => {
    if (!propClassId) return;

    const confirmDelete = window.confirm("Are you sure you want to delete ALL students of this class?");
    if (!confirmDelete) return;

    const res = await deleteData(`/api/faculty/delete-students/${propClassId}`);

    if (res?.success) {
      alert(res.message || "Students deleted successfully");
      setStudents([]);
    } else {
      alert(res?.message || "Delete failed");
    }
  };

  // If classId is passed from modal → show clean view (no dropdowns)
  const isPreSelected = !!propClassId;

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Students List</h2>

        {isPreSelected && (
          <button
            onClick={handleDeleteStudents}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-xl transition"
          >
            Delete All Students
          </button>
        )}
      </div>

      {/* Show year/half and class selector ONLY if no classId is passed */}
      {!isPreSelected && (
        <>
          <div className="flex gap-3 mb-6">
            <select
  value={selectedYear}
  onChange={(e) => setSelectedYear(Number(e.target.value))}
>
  {years.map((yr) => (
    <option key={yr} value={yr}>{yr}</option>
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

          <div className="mb-6">
            <select
              value={propClassId || ""}
              onChange={(e) => fetchStudents(e.target.value)}
              className="w-full border rounded px-4 py-3"
            >
              <option value="">Select Class</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.subject} - Sem {c.semester} - Sec {c.section}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      {/* Subject selector for Semester 8 */}
      {subjects.length > 0 && (
        <div className="mb-6">
          <select
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              fetchStudents(propClassId, e.target.value);
            }}
            className="w-full border rounded px-4 py-3"
          >
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.subject}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Students Table */}
      <div className="overflow-x-auto border rounded-xl">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">Roll No</th>
              <th className="px-6 py-4 text-left font-semibold">Name</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="2" className="text-center py-10 text-gray-500">
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center py-10">
                  <div className="text-gray-500 mb-4">No students found in this class</div>
                  <button
                    onClick={() => navigate("/upload-students")}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl"
                  >
                    Upload Students
                  </button>
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{s.rollNo}</td>
                  <td className="px-6 py-4">{s.name}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewStudents;