

// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api";

// const PreviousResults = ({ session, onClose }) => {
//   const [groupedData, setGroupedData] = useState({});
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const res = await fetchDataFromApi(
//           `/api/faculty/previous-results?session=${encodeURIComponent(session)}`
//         );

//         if (res?.success) {
//           const grouped = (res.data || []).reduce((acc, item) => {
//             const key = `${item.classId}_${item.section}`;

//             if (!acc[key]) {
//              acc[key] = {
//   classId: item.classId,
//   subject: item.subject || "Unknown",
//   semester: item.semester || "-",
//   section: item.section || "A",
//   session: item.session,   // ✅ ADD THIS
//   students: []
// };
//             }

//             acc[key].students.push(item);
//             return acc;
//           }, {});

//           setGroupedData(grouped);
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, [session]);

//   // ✅ Download function
//   const downloadResults = () => {
//     if (!selectedClass) return;

//     downloadFileFromApi(
//       `/api/faculty/export-previous-results?classId=${selectedClass.classId}&session=${encodeURIComponent(session)}`,
//       `results_${selectedClass.subject}_sec${selectedClass.section}.xlsx`
//     );
//   };

//   // ✅ Loading
//   if (loading) {
//     return <div className="text-center py-10">Loading previous results...</div>;
//   }

//   // ✅ No data
//   if (Object.keys(groupedData).length === 0) {
//     return <div className="text-center py-10">No previous records found</div>;
//   }

//   // ✅ CLASS LIST VIEW
//   if (!selectedClass) {
//     return (
//       <div>
//         <h2 className="text-xl font-bold mb-6">Locked Classes</h2>

//         {Object.values(groupedData).map((cls) => (
//           <div
//             key={`${cls.classId}_${cls.section}`}
//             onClick={() => setSelectedClass(cls)}
//             className="p-4 border rounded-xl mb-3 cursor-pointer hover:bg-gray-50"
//           >
//             <h3 className="font-bold">
//               {cls.subject} (Sec {cls.section})
//             </h3>
//             <p className="text-sm text-gray-500">
//               Semester {cls.semester} • {cls.students.length} Students
//             </p>
//           </div>
//         ))}
//       </div>
//     );
//   }
// <div className="mb-4 flex justify-between items-center">
//   <button
//     onClick={onClose}
//     className="text-blue-600 font-medium"
//   >
//     ← Back
//   </button>

//   <h2 className="text-lg font-bold">Previous Results</h2>
// </div>
//   // ✅ STUDENT VIEW
//   return (
//     <div className="py-8">
//       {/* 🔙 Back Button */}
//       <button
//         onClick={() => setSelectedClass(null)}
//         className="mb-4 text-white block px-2 py-2 bg-indigo-950 font-medium"
//       >
//          Back to Classes
//       </button>

//       {/* 📌 Header */}
//       <h2 className="text-xl inline mr-8 font-bold mb-4">
//         {selectedClass.subject} (Sem {selectedClass.semester} - Sec {selectedClass.section}) 
//       </h2>
//       <h2 className="text-xl  mr-8 font-bold mb-4">
//        Session {selectedClass.session}   </h2>

    
//       <button
//         onClick={downloadResults}
//         className="mb-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//       >
//         Download Results
//       </button>

//       {/* 📊 Table */}
//       <div className="overflow-x-auto border rounded-lg">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2">Roll</th>
//               <th className="p-2">Name</th>
//               <th className="p-2">Internal (Converted)</th>
//               <th className="p-2">External (Converted)</th>
//               <th className="p-2">Total</th>
//               <th className="p-2">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {selectedClass.students.map((s) => {
//               // ✅ Converted values (safe fallback)
//               const internal = s.collegeInternal ?? "-";
//               const external = s.collegeExternal ?? "-";
//               const total = s.total ?? "-";

//               return (
//                 <tr key={s._id} className="text-center border-t">
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{internal}</td>
//                   <td>{external}</td>
//                   <td>{total}</td>
//                   <td>{s.resultStatus}</td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default PreviousResults;
import React, { useEffect, useState } from "react";
import { fetchDataFromApi, downloadFileFromApi } from "../../utils/api";

const PreviousResults = ({ onClose }) => {
  const [sessions, setSessions] = useState([]);           // Dynamic sessions
  const [selectedSession, setSelectedSession] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("all"); // "all", "odd", "even"
  const [groupedData, setGroupedData] = useState({});     // Grouped by classId_section
  const [selectedClass, setSelectedClass] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionLoading, setSessionLoading] = useState(true);

  // 1. Fetch unique sessions that have previous results
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setSessionLoading(true);
        const res = await fetchDataFromApi("/api/faculty/previous-sessions"); // New API endpoint needed
        if (res?.success) {
          setSessions(res.data || []);
          if (res.data?.length > 0) {
            setSelectedSession(res.data[0]); // Auto-select latest/first session
          }
        }
      } catch (err) {
        console.error("Failed to fetch sessions:", err);
      } finally {
        setSessionLoading(false);
      }
    };

    fetchSessions();
  }, []);

  // 2. Fetch results when session changes
  useEffect(() => {
    if (!selectedSession) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchDataFromApi(
          `/api/faculty/previous-results?session=${encodeURIComponent(selectedSession)}`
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
                session: item.session,
                students: [],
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
  }, [selectedSession]);

  // Filter classes by semester (Odd/Even/All)
  const filteredClasses = Object.values(groupedData).filter((cls) => {
    if (semesterFilter === "all") return true;
    const sem = parseInt(cls.semester);
    if (isNaN(sem)) return true;
    return semesterFilter === "odd" ? sem % 2 === 1 : sem % 2 === 0;
  });

  const downloadResults = () => {
    if (!selectedClass) return;
    downloadFileFromApi(
      `/api/faculty/export-previous-results?classId=${selectedClass.classId}&session=${encodeURIComponent(selectedSession)}`,
      `results_${selectedClass.subject}_sec${selectedClass.section}_${selectedSession}.xlsx`
    );
  };

  // Loading States
  if (sessionLoading) {
    return <div className="text-center py-10">Loading available sessions...</div>;
  }

  if (sessions.length === 0) {
    return <div className="text-center py-10">No previous results found</div>;
  }

  // Session + Semester Filter UI
  if (!selectedClass) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Previous Results</h2>
          <button onClick={onClose} className="text-blue-600 font-medium">Close</button>
        </div>

        {/* Session Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Select Session</label>
          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {sessions.map((sess) => (
              <option key={sess} value={sess}>
                {sess}
              </option>
            ))}
          </select>
        </div>

        {/* Even / Odd / All Toggle */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Semester Filter</label>
          <div className="flex bg-gray-100 rounded-xl p-1 w-fit">
            {["all", "odd", "even"].map((type) => (
              <button
                key={type}
                onClick={() => setSemesterFilter(type)}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  semesterFilter === type
                    ? "bg-indigo-600 text-white shadow"
                    : "hover:bg-gray-200"
                }`}
              >
                {type === "all" ? "All" : type === "odd" ? "Odd Semester" : "Even Semester"}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10">Loading records...</div>
        ) : filteredClasses.length === 0 ? (
          <div className="text-center py-10 text-gray-500">No records found for this filter</div>
        ) : (
          <div>
            <h3 className="font-semibold mb-4">Available Classes / Subjects</h3>
            <div className="grid gap-3">
              {filteredClasses.map((cls) => (
                <div
                  key={`${cls.classId}_${cls.section}`}
                  onClick={() => setSelectedClass(cls)}
                  className="p-5 border rounded-2xl cursor-pointer hover:bg-gray-50 hover:border-indigo-300 transition-all"
                >
                  <h4 className="font-bold text-lg">
                    {cls.subject} (Sec {cls.section})
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Semester {cls.semester} • {cls.students.length} Students • Session {cls.session}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Student Results View
  return (
    <div className="py-6 px-4">
      {/* Back Button */}
      <button
        onClick={() => setSelectedClass(null)}
        className="mb-6 flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium"
      >
        ← Back to Classes
      </button>

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {selectedClass.subject} (Sem {selectedClass.semester} - Sec {selectedClass.section})
        </h2>
        <p className="text-gray-600">Session: {selectedClass.session}</p>
      </div>

      <button
        onClick={downloadResults}
        className="mb-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium flex items-center gap-2"
      >
        📥 Download Excel
      </button>

      {/* Results Table */}
      <div className="overflow-x-auto border rounded-2xl shadow-sm">
        <table className="w-full text-sm min-w-full">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="p-4 text-left">Roll No</th>
              <th className="p-4 text-left">Student Name</th>
              <th className="p-4 text-center">Internal (Converted)</th>
              <th className="p-4 text-center">External (Converted)</th>
              <th className="p-4 text-center">Total</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {selectedClass.students.map((s) => {
              const internal = s.collegeInternal ?? "-";
              const external = s.collegeExternal ?? "-";
              const total = s.total ?? "-";

              return (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="p-4">{s.rollNo}</td>
                  <td className="p-4 font-medium">{s.name}</td>
                  <td className="p-4 text-center">{internal}</td>
                  <td className="p-4 text-center">{external}</td>
                  <td className="p-4 text-center font-semibold">{total}</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        s.resultStatus === "Pass"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.resultStatus || "N/A"}
                    </span>
                  </td>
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