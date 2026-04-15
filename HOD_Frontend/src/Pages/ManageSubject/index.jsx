// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi, postData, editData, deleteData } from "../../utils/api";

// const ManageSubjects = () => {
//   const [semester, setSemester] = useState("");
//   const [subjectName, setSubjectName] = useState("");
//   const [subjectCode, setSubjectCode] = useState("");
//   const [subjects, setSubjects] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ text: "", type: "" });

//   // ---------------- SESSION HANDLING ----------------
//   const currentMonth = new Date().getMonth() + 1;
//   const currentYear = new Date().getFullYear();
//   const startYear = 2026;
//   const futureYears = 8;
//   const years = Array.from(
//     { length: currentYear - startYear + futureYears + 1 },
//     (_, i) => startYear + i
//   );

//   const defaultHalf = currentMonth <= 6 ? "odd" : "even";
//   const [selectedYear, setSelectedYear] = useState(currentYear);
//   const [selectedHalf, setSelectedHalf] = useState(defaultHalf);

//   const getSession = (year, half) => {
//     return half === "odd" ? `${year}-01_${year}-06` : `${year}-07_${year}-12`;
//   };

//   const session = getSession(selectedYear, selectedHalf);

//   // ---------------- FETCH SUBJECTS ----------------
//   const getSubjects = async (sem, ses) => {
//     if (!sem || !ses) return;
//     setLoading(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/hod/subjects/${sem}?session=${encodeURIComponent(ses)}`
//       );
//       if (res?.success) setSubjects(res.data || []);
//       else setSubjects([]);
//     } catch (err) {
//       console.error(err);
//       setSubjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getSubjects(semester, session);
//     setMessage({ text: "", type: "" });
//   }, [semester, session]);

//   // ---------------- FORM HELPERS ----------------
//   const resetForm = () => {
//     setSubjectName("");
//     setSubjectCode("");
//     setEditingId(null);
//   };

//   const showMessage = (text, type = "success") => {
//     setMessage({ text, type });
//     setTimeout(() => setMessage({ text: "", type: "" }), 4000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!semester || !session) return;

//     const res = await postData("/api/hod/create-subject", {
//       session,
//       semester,
//       subjectName,
//       subjectCode,
//     });

//     if (res?.success) {
//       showMessage(res.message || "Subject added successfully");
//       resetForm();
//       getSubjects(semester, session);
//     } else {
//       showMessage(res?.message || "Failed to add subject", "danger");
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     if (!editingId) return;

//     try {
//       const res = await editData(`/api/hod/update-subject/${editingId}`, {
//         session,
//         subjectName,
//         subjectCode,
//       });

//       if (res?.data?.success) {
//         const updatedSubject = res.data.data;
//         setSubjects((prev) =>
//           prev.map((sub) => (sub._id === editingId ? updatedSubject : sub))
//         );
//         showMessage(res.data.message || "Subject updated successfully");
//         resetForm();
//       } else {
//         showMessage(res?.data?.message || "Failed to update subject", "danger");
//       }
//     } catch (error) {
//       console.error("Update error:", error);
//       showMessage("Update failed", "danger");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this subject?")) return;

//     const res = await deleteData(`/api/hod/delete-subject/${id}`);

//     if (res.success) {
//       showMessage("Subject deleted successfully");
//       getSubjects(semester, session);
//     } else {
//       showMessage(res.message || "Delete failed", "danger");
//     }
//   };

//   const handleEdit = (sub) => {
//     setSubjectName(sub.subjectName);
//     setSubjectCode(sub.subjectCode);
//     setEditingId(sub._id);
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-6">

//       {/* Header */}
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">
//         {editingId ? "Edit Subject" : "Manage Subjects"}
//       </h2>

//       {/* SESSION SELECT */}
//       <div className="mb-4 flex gap-4 items-center">
//         <select
//           value={selectedYear}
//           onChange={(e) => setSelectedYear(Number(e.target.value))}
//           className="border rounded-lg px-3 py-2"
//         >
//           {years.map((yr) => (
//             <option key={yr} value={yr}>{yr}</option>
//           ))}
//         </select>

//         <select
//           value={selectedHalf}
//           onChange={(e) => setSelectedHalf(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         >
//           <option value="odd">Jan–Jun</option>
//           <option value="even">Jul–Dec</option>
//         </select>

//         <span className="font-semibold">Session: {session}</span>
//       </div>

//       {/* Alert */}
//       {message.text && (
//         <div
//           className={`mb-4 rounded-lg px-4 py-3 text-sm ${
//             message.type === "danger"
//               ? "bg-red-100 text-red-700"
//               : "bg-green-100 text-green-700"
//           }`}
//         >
//           {message.text}
//         </div>
//       )}

//       {/* Form */}
//       <div className="bg-white shadow-md rounded-xl p-6 mb-8 border">
//         <form
//           onSubmit={editingId ? handleUpdate : handleSubmit}
//           className="grid md:grid-cols-3 gap-4"
//         >
//           {/* Semester */}
//           <div>
//             <label className="text-sm font-medium text-gray-700">Semester</label>
//             <select
//               value={semester}
//               disabled={editingId}
//               onChange={(e) => setSemester(e.target.value)}
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             >
//               <option value="">Select Semester</option>
//               {Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => (
//                 <option key={sem} value={sem}>Semester {sem}</option>
//               ))}
//             </select>
//           </div>

//           {/* Subject Name */}
//           <div>
//             <label className="text-sm font-medium text-gray-700">Subject Name</label>
//             <input
//               type="text"
//               value={subjectName}
//               onChange={(e) => setSubjectName(e.target.value)}
//               placeholder="Data Structures"
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           {/* Subject Code */}
//           <div>
//             <label className="text-sm font-medium text-gray-700">Subject Code</label>
//             <input
//               type="text"
//               value={subjectCode}
//               onChange={(e) => setSubjectCode(e.target.value)}
//               placeholder="CS-301"
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           {/* Submit */}
//           <div className="md:col-span-3 flex gap-3 mt-2">
//             <button
//               type="submit"
//               className={`px-6 py-2 rounded-lg font-medium text-white ${
//                 editingId ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"
//               }`}
//             >
//               {editingId ? "Update Subject" : "Add Subject"}
//             </button>

//             {editingId && (
//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="px-5 py-2 rounded-lg border hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* Subjects Table */}
//       {semester && (
//         <div className="bg-white shadow-md rounded-xl border overflow-hidden">
//           <div className="px-6 py-4 border-b bg-gray-50 font-semibold">
//             Subjects – Semester {semester} – Session {session}
//           </div>

//           {loading ? (
//             <div className="p-8 text-center text-gray-500">Loading subjects...</div>
//           ) : subjects.length === 0 ? (
//             <div className="p-8 text-center text-gray-500">No subjects found</div>
//           ) : (
//             <table className="w-full text-sm">
//               <thead className="bg-gray-100 text-gray-700">
//                 <tr>
//                   <th className="text-left px-6 py-3">Subject</th>
//                   <th className="text-left px-6 py-3">Code</th>
//                   <th className="text-left px-6 py-3">Section</th>
//                   <th className="text-left px-6 py-3">Created By</th>
//                   <th className="text-center px-6 py-3">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {subjects.map((sub) => (
//                   <tr key={sub._id} className="border-t hover:bg-gray-50 transition">
//                     <td className="px-6 py-4 font-medium text-gray-800">{sub.subjectName}</td>
//                     <td className="px-6 py-4">
//                       <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
//                         {sub.subjectCode}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
//                         {sub.section || "—"}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-gray-500">{sub.createdByName || "—"}</td>
//                     <td className="px-6 py-4 text-center space-x-2">
//                       <button
//                         onClick={() => handleEdit(sub)}
//                         className="px-3 py-1 text-sm rounded-md bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(sub._id)}
//                         className="px-3 py-1 text-sm rounded-md bg-red-100 text-red-700 hover:bg-red-200"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageSubjects;


import React, { useEffect, useState } from "react";
import { fetchDataFromApi, postData } from "../../utils/api";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

const ManageSubjects = () => {
  const [semester, setSemester] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const [excelSubjects, setExcelSubjects] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createdSubjects, setCreatedSubjects] = useState([]);
  const [hideExcelSection, setHideExcelSection] = useState(false);

  // SESSION
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const session =
    currentMonth <= 6
      ? `${currentYear}-01_${currentYear}-06`
      : `${currentYear}-07_${currentYear}-12`;

  // FETCH SUBJECTS
  const getSubjects = async () => {
    if (!semester) return;
    setLoading(true);
    try {
      const res = await fetchDataFromApi(
        `/api/hod/subjects/${semester}?session=${encodeURIComponent(session)}`
      );
      setSubjects(res?.data || []);
    } catch {
      setSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  // FETCH EXCEL SUBJECTS
  const fetchUploadedSubjects = async () => {
    const res = await fetchDataFromApi("/api/hod/get-uploaded-subjects");
    if (res?.success) setExcelSubjects(res.data || []);
  };

  useEffect(() => {
    getSubjects();
    fetchUploadedSubjects();
  }, [semester]);

  // MESSAGES
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  // EXCEL UPLOAD
  const handleExcelUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      showMessage("Please upload only Excel file (.xlsx or .xls)", "danger");
      e.target.value = "";
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        `${apiUrl}/api/hod/upload-subject-excel`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data?.success) {
        showMessage(`Excel uploaded successfully! ${res.data.count || 0} subjects found.`);
        fetchUploadedSubjects();
        e.target.value = "";
        setHideExcelSection(false); // show section again after new upload
      } else {
        showMessage(res.data?.message || "Upload failed", "danger");
      }
    } catch (error) {
      console.error("Upload error:", error);
      showMessage("Upload failed. Please try again.", "danger");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckboxChange = (sub) => {
    if (selectedSubjects.some(s => s._id === sub._id)) {
      setSelectedSubjects(prev => prev.filter(s => s._id !== sub._id));
    } else {
      setSelectedSubjects(prev => [...prev, sub]);
    }
  };

  const handleSelectAll = () => {
    setSelectedSubjects(excelSubjects);
  };

  // BULK CREATE
  const handleBulkCreate = async () => {
    if (!semester) {
      showMessage("Please select a semester first", "danger");
      return;
    }
    if (selectedSubjects.length === 0) {
      showMessage("Please select at least one subject", "danger");
      return;
    }

    const payload = selectedSubjects.map((s) => ({
      subjectName: s.subjectName,
      subjectCode: s.subjectCode,
    }));

    setLoading(true);
    try {
      const res = await postData("/api/hod/bulk-create-subjects", {
        semester,
        session,
        subjects: payload,
      });

      if (res?.success) {
        setCreatedSubjects(res.data || selectedSubjects); // store created subjects for modal
        setShowSuccessModal(true);
        setSelectedSubjects([]);
        setHideExcelSection(true);   // Hide excel section after successful create
        getSubjects();               // Refresh main subjects table
        showMessage(`Successfully created ${res.createdCount} subjects`, "success");
      } else {
        showMessage(res?.message || "Failed to create subjects", "danger");
      }
    } catch (err) {
      showMessage("Something went wrong", "danger");
    } finally {
      setLoading(false);
    }
  };

  // MANUAL ADD
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!semester) {
      showMessage("Please select semester", "danger");
      return;
    }

    const res = await postData("/api/hod/create-subject", {
      semester,
      session,
      subjectName,
      subjectCode,
    });

    if (res?.success) {
      showMessage("Subject added successfully");
      setSubjectName("");
      setSubjectCode("");
      getSubjects();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Subjects</h2>

      {message.text && (
        <div className={`mb-4 p-4 rounded-lg text-sm font-medium ${
          message.type === "danger" 
            ? "bg-red-100 text-red-700 border border-red-300" 
            : "bg-green-100 text-green-700 border border-green-300"
        }`}>
          {message.text}
        </div>
      )}

      {/* Semester Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Semester</label>
        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="w-full md:w-64 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Choose Semester --</option>
          {[1,2,3,4,5,6,7,8].map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>
      </div>

      {/* Manual Add */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Add Subject Manually</h3>
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
          <input
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            placeholder="Subject Name"
            className="flex-1 min-w-[250px] border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            value={subjectCode}
            onChange={(e) => setSubjectCode(e.target.value)}
            placeholder="Subject Code"
            className="flex-1 min-w-[180px] border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Add Subject
          </button>
        </form>
      </div>

      {/* Excel Upload Section - Hidden after successful bulk create */}
      {!hideExcelSection && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Upload Subjects via Excel</h3>
          
          <input 
            type="file" 
            accept=".xlsx,.xls" 
            onChange={handleExcelUpload}
            disabled={loading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-4"
          />

          {loading && <p className="text-blue-600 mt-2">Uploading Excel file...</p>}

          {excelSubjects.length > 0 && (
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium">Uploaded Subjects ({excelSubjects.length})</h4>
                <button
                  onClick={handleSelectAll}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Select All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-auto border rounded-xl p-4 bg-gray-50">
                {excelSubjects.map((sub) => (
                  <div key={sub._id} className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:shadow-sm transition">
                    <input
                      type="checkbox"
                      checked={selectedSubjects.some(s => s._id === sub._id)}
                      onChange={() => handleCheckboxChange(sub)}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <div>
                      <p className="font-medium">{sub.subjectName}</p>
                      <p className="text-sm text-gray-500">{sub.subjectCode}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleBulkCreate}
                disabled={selectedSubjects.length === 0 || loading}
                className={`mt-6 w-full py-4 rounded-xl font-semibold text-white transition ${
                  selectedSubjects.length === 0 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Create Selected Subjects ({selectedSubjects.length})
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Subjects Table */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Existing Subjects (Semester {semester || "—"})</h3>
        
        {loading ? (
          <p className="text-center py-8 text-gray-500">Loading subjects...</p>
        ) : subjects.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-4 font-medium">Subject Name</th>
                  <th className="text-left p-4 font-medium">Subject Code</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((s) => (
                  <tr key={s._id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">{s.subjectName}</td>
                    <td className="p-4 text-gray-600">{s.subjectCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-12 text-gray-500">No subjects found for selected semester</p>
        )}
      </div>

      {/* Success Modal - Shows all created subjects */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b">
              <h3 className="text-2xl font-bold text-green-600">✅ Subjects Created Successfully!</h3>
              <p className="text-gray-600 mt-1">Following subjects have been added for Semester {semester}</p>
            </div>

            <div className="p-6 max-h-[60vh] overflow-auto">
              <div className="space-y-3">
                {createdSubjects.map((sub, index) => (
                  <div key={index} className="flex justify-between items-center bg-green-50 p-4 rounded-2xl border border-green-100">
                    <div>
                      <p className="font-semibold">{sub.subjectName}</p>
                      <p className="text-sm text-green-700">{sub.subjectCode}</p>
                    </div>
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-t flex justify-end">
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  setCreatedSubjects([]);
                }}
                className="px-8 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-2xl font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageSubjects;
// import React, { useEffect, useState } from "react";
// import { fetchDataFromApi, postData, editData, deleteData } from "../../utils/api";

// const ManageSubjects = () => {
//   const [semester, setSemester] = useState("");
//   const [subjectName, setSubjectName] = useState("");
//   const [subjectCode, setSubjectCode] = useState("");
//   const [subjects, setSubjects] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ text: "", type: "" });

//   // ---------------- DYNAMIC SESSION HANDLING ----------------
//   // Automatically calculates session based on current date
//   const currentMonth = new Date().getMonth() + 1;
//   const currentYear = new Date().getFullYear();
  
//   // Logic: Jan-Jun = odd, Jul-Dec = even
//   const sessionType = currentMonth <= 6 ? "odd" : "even";
//   const session = sessionType === "odd" 
//     ? `${currentYear}-01_${currentYear}-06` 
//     : `${currentYear}-07_${currentYear}-12`;

//   // ---------------- FETCH SUBJECTS ----------------
//   const getSubjects = async (sem, ses) => {
//     if (!sem || !ses) return;
//     setLoading(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/hod/subjects/${sem}?session=${encodeURIComponent(ses)}`
//       );
//       if (res?.success) setSubjects(res.data || []);
//       else setSubjects([]);
//     } catch (err) {
//       console.error(err);
//       setSubjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getSubjects(semester, session);
//     setMessage({ text: "", type: "" });
//   }, [semester, session]);

//   // ---------------- FORM HELPERS ----------------
//   const resetForm = () => {
//     setSubjectName("");
//     setSubjectCode("");
//     setEditingId(null);
//   };

//   const showMessage = (text, type = "success") => {
//     setMessage({ text, type });
//     setTimeout(() => setMessage({ text: "", type: "" }), 4000);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!semester || !session) return;

//     const res = await postData("/api/hod/create-subject", {
//       session,
//       semester,
//       subjectName,
//       subjectCode,
//     });

//     if (res?.success) {
//       showMessage(res.message || "Subject added successfully");
//       resetForm();
//       getSubjects(semester, session);
//     } else {
//       showMessage(res?.message || "Failed to add subject", "danger");
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     if (!editingId) return;

//     try {
//       const res = await editData(`/api/hod/update-subject/${editingId}`, {
//         session,
//         subjectName,
//         subjectCode,
//       });

//       if (res?.data?.success) {
//         const updatedSubject = res.data.data;
//         setSubjects((prev) =>
//           prev.map((sub) => (sub._id === editingId ? updatedSubject : sub))
//         );
//         showMessage(res.data.message || "Subject updated successfully");
//         resetForm();
//       } else {
//         showMessage(res?.data?.message || "Failed to update subject", "danger");
//       }
//     } catch (error) {
//       console.error("Update error:", error);
//       showMessage("Update failed", "danger");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this subject?")) return;

//     const res = await deleteData(`/api/hod/delete-subject/${id}`);

//     if (res.success) {
//       showMessage("Subject deleted successfully");
//       getSubjects(semester, session);
//     } else {
//       showMessage(res.message || "Delete failed", "danger");
//     }
//   };

//   const handleEdit = (sub) => {
//     setSubjectName(sub.subjectName);
//     setSubjectCode(sub.subjectCode);
//     setEditingId(sub._id);
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold text-gray-800">
//           {editingId ? "Edit Subject" : "Manage Subjects"}
//         </h2>
//         <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg border border-blue-100 font-medium">
//           Current Session: {session.replace("_", " to ")}
//         </div>
//       </div>

//       {/* Alert */}
//       {message.text && (
//         <div
//           className={`mb-4 rounded-lg px-4 py-3 text-sm ${
//             message.type === "danger"
//               ? "bg-red-100 text-red-700"
//               : "bg-green-100 text-green-700"
//           }`}
//         >
//           {message.text}
//         </div>
//       )}

//       {/* Form */}
//       <div className="bg-white shadow-md rounded-xl p-6 mb-8 border">
//         <form
//           onSubmit={editingId ? handleUpdate : handleSubmit}
//           className="grid md:grid-cols-3 gap-4"
//         >
//           <div>
//             <label className="text-sm font-medium text-gray-700">Semester</label>
//             <select
//               value={semester}
//               disabled={editingId}
//               onChange={(e) => setSemester(e.target.value)}
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             >
//               <option value="">Select Semester</option>
//               {Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => (
//                 <option key={sem} value={sem}>Semester {sem}</option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">Subject Name</label>
//             <input
//               type="text"
//               value={subjectName}
//               onChange={(e) => setSubjectName(e.target.value)}
//               placeholder="e.g. Operating Systems"
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">Subject Code</label>
//             <input
//               type="text"
//               value={subjectCode}
//               onChange={(e) => setSubjectCode(e.target.value)}
//               placeholder="e.g. CS-402"
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           <div className="md:col-span-3 flex gap-3 mt-2">
//             <button
//               type="submit"
//               className={`px-6 py-2 rounded-lg font-medium text-white ${
//                 editingId ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"
//               }`}
//             >
//               {editingId ? "Update Subject" : "Add Subject"}
//             </button>

//             {editingId && (
//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="px-5 py-2 rounded-lg border hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* Subjects Table */}
//       {semester && (
//         <div className="bg-white shadow-md rounded-xl border overflow-hidden">
//           <div className="px-6 py-4 border-b bg-gray-50 font-semibold flex justify-between">
//             <span>Subjects for Semester {semester}</span>
//             <span className="text-gray-500 text-sm font-normal">Auto-detect Session: {session}</span>
//           </div>

//           {loading ? (
//             <div className="p-8 text-center text-gray-500">Loading subjects...</div>
//           ) : subjects.length === 0 ? (
//             <div className="p-8 text-center text-gray-500">No subjects found for this semester.</div>
//           ) : (
//             <table className="w-full text-sm">
//               <thead className="bg-gray-100 text-gray-700">
//                 <tr>
//                   <th className="text-left px-6 py-3">Subject</th>
//                   <th className="text-left px-6 py-3">Code</th>
//                   <th className="text-center px-6 py-3">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {subjects.map((sub) => (
//                   <tr key={sub._id} className="border-t hover:bg-gray-50 transition">
//                     <td className="px-6 py-4 font-medium text-gray-800">{sub.subjectName}</td>
//                     <td className="px-6 py-4">
//                       <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
//                         {sub.subjectCode}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-center space-x-2">
//                       <button
//                         onClick={() => handleEdit(sub)}
//                         className="px-3 py-1 text-sm rounded-md bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(sub._id)}
//                         className="px-3 py-1 text-sm rounded-md bg-red-100 text-red-700 hover:bg-red-200"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageSubjects;