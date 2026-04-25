// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi, postData } from "../../utils/api";
// import axios from "axios";
// // import { MyContext } from "../../App";
// import { Trash2, CheckSquare, Square, PlusCircle, FileUp } from "lucide-react";
// import { MyContext } from "../../App";

// const apiUrl = import.meta.env.VITE_API_URL;

// const ManageSubjects = () => {
//   const context = useContext(MyContext);
//   const [semester, setSemester] = useState("");
//   const [subjectName, setSubjectName] = useState("");
//   const [subjectCode, setSubjectCode] = useState("");
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [excelSubjects, setExcelSubjects] = useState([]);
//   const [selectedSubjects, setSelectedSubjects] = useState([]);
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [createdSubjects, setCreatedSubjects] = useState([]);

//   const currentMonth = new Date().getMonth() + 1;
//   const currentYear = new Date().getFullYear();
//   const session =
//     currentMonth <= 6
//       ? `${currentYear}-01_${currentYear}-06`
//       : `${currentYear}-07_${currentYear}-12`;

//   const fetchUploadedSubjects = async () => {
//     const res = await fetchDataFromApi("/api/hod/get-uploaded-subjects");
//     if (res?.success) setExcelSubjects(res.data || []);
//   };

//   const getSubjects = async () => {
//     if (!semester) return;
//     setLoading(true);
//     try {
//       const res = await fetchDataFromApi(
//         `/api/hod/subjects/${semester}?session=${encodeURIComponent(session)}`,
//       );
//       setSubjects(res?.data || []);
//     } catch {
//       setSubjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getSubjects();
//     fetchUploadedSubjects();
//   }, [semester]);
//   const handleExcelUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await axios.post(
//         `${apiUrl}/api/hod/upload-subject-excel`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//           },
//         },
//       );

//       if (res.data.success) {
//         context?.openAlertBox(
//           "success",
//           `${res.data.count || 0} subjects added`,
//         );

//         fetchUploadedSubjects(); // 🔥 refresh immediately
//       }
//     } catch {
//       context?.openAlertBox("error", "Upload failed");
//     }
//   };

//   // DELETE SELECTED (Matches Router Path)
//   const handleDeleteSelected = async () => {
//     if (selectedSubjects.length === 0) return;
//     const ids = selectedSubjects.map((s) => s._id);

//     try {
//       // NOTE: Changed path to match your Backend Router exactly
//       const res = await axios.delete(
//         `${apiUrl}/api/hod/delete-selected-uploaded-subjects`,
//         {
//           data: { ids },
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//           },
//         },
//       );

//       if (res.data.success) {
//         context?.openAlertBox("success", "Selected items deleted");
//         setExcelSubjects((prev) => prev.filter((s) => !ids.includes(s._id)));
//         setSelectedSubjects([]);
//       }
//     } catch (err) {
//       context?.openAlertBox("error", "Failed to delete items");
//     }
//   };

//   // DELETE ALL (Matches Router Path)
//   const handleDeleteAll = async () => {
//     if (!window.confirm("Clear all uploaded subjects?")) return;
//     try {
//       const res = await axios.delete(
//         `${apiUrl}/api/hod/delete-all-uploaded-subjects`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//           },
//         },
//       );
//       if (res.data.success) {
//         context?.openAlertBox("success", "Queue cleared");
//         setExcelSubjects([]);
//         setSelectedSubjects([]);
//       }
//     } catch (err) {
//       context?.openAlertBox("error", "Failed to clear list");
//     }
//   };

//   // MANUAL ADD (Now calling the correct API)
//   // 1. ADD THIS CHECK TO BOTH CREATE FUNCTIONS
//   const validateAction = () => {
//   if (!semester || semester === "") {
//     context?.openAlertBox("error", "Action Denied: Please select a semester first.");
//     return false;
//   }
//   return true;
// };

//   // 2. UPDATED MANUAL SUBMIT
//   const handleManualSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateAction()) return; // Silent fail check

//     try {
//       const res = await postData("/api/hod/create-subject", {
//         semester,
//         session,
//         subjectName,
//         subjectCode,
//       });

//       if (res?.success) {
//         context?.openAlertBox("success", "Subject added successfully");
//         setSubjectName("");
//         setSubjectCode("");
//         getSubjects();
//       } else {
//         context?.openAlertBox(
//           "danger",
//           res?.message || "Failed to add subject",
//         );
//       }
//     } catch (err) {
//       context?.openAlertBox("error", "Error connecting to server");
//     }
//   };

//   // 3. UPDATED BULK CREATE
//   const handleBulkCreate = async () => {
//     if (!validateAction()) return; // Silent fail check
//     if (selectedSubjects.length === 0) {
//       context?.openAlertBox("error", "Select at least one subject to create");
//       return;
//     }
//     if(!semester)
//     {
//       context?.openAlertBox("error", "Select semester to create");
//       return;
//     }

//     setLoading(true);
//     try {
//       const payload = selectedSubjects.map((s) => ({
//         subjectName: s.subjectName,
//         subjectCode: s.subjectCode,
//       }));

//       const res = await postData("/api/hod/bulk-create-subjects", {
//         semester,
//         session,
//         subjects: payload,
//       });

//       if (res?.success) {
//         context?.openAlertBox(
//           "success",
//           `Successfully created ${res.createdCount} subjects`,
//         );

//         // Keep uncreated subjects in queue
//         const createdIds = selectedSubjects.map((s) => s._id);
//         setExcelSubjects((prev) =>
//           prev.filter((s) => !createdIds.includes(s._id)),
//         );

//         setSelectedSubjects([]);
//         getSubjects(); // Refresh the list
//       }
//     } catch (err) {
//       context?.openAlertBox("danger", "Bulk creation failed");
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div className="max-w-7xl mx-auto p-4 md:p-8">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//         <h2 className="text-4xl font-black text-gray-800 tracking-tight">
//           Manage Subjects
//         </h2>
//         <div className="bg-white border-2 border-blue-100 px-6 py-2 rounded-2xl shadow-sm">
//           <span className="text-xs font-bold text-blue-400 uppercase block">
//             Active Session
//           </span>
//           <span className="text-blue-700 font-bold">
//             {session.replace("_", " / ")}
//           </span>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//         {/* LEFT: Controls */}
//         <div className="lg:col-span-4 space-y-6">
//           <div className="bg-white p-6 rounded-[2rem] border-2 border-gray-100 shadow-sm">
//             <label className="text-xs font-black text-gray-400 uppercase mb-3 block">
//               1. Select Semester
//             </label>
//             <select
//               value={semester}
//               onChange={(e) => setSemester(e.target.value)}
//               className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-4 focus:ring-blue-100 transition-all font-bold text-gray-700"
//             >
//               <option value="">Choose Semester</option>
//               {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
//                 <option key={s} value={s}>
//                   Semester {s}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="bg-white p-6 rounded-[2rem] border-2 border-gray-100 shadow-sm">
//             <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
//               <PlusCircle size={20} className="text-blue-500" /> Quick Add
//             </h3>
//             <form onSubmit={handleManualSubmit} className="space-y-4">
//               <input
//                 value={subjectName}
//                 onChange={(e) => setSubjectName(e.target.value)}
//                 placeholder="Subject Name"
//                 className="w-full bg-gray-50 border-none rounded-xl px-4 py-3"
//                 required
//               />
//               <input
//                 value={subjectCode}
//                 onChange={(e) => setSubjectCode(e.target.value)}
//                 placeholder="Code (e.g. CS101)"
//                 className="w-full bg-gray-50 border-none rounded-xl px-4 py-3"
//                 required
//               />
//               <button
//                 type="submit"
//                 className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:scale-[1.02] transition-transform"
//               >
//                 Create Now
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* RIGHT: Upload Queue */}
//         <div className="lg:col-span-8">
//           <div className="bg-white rounded-[2rem] border-2 border-gray-100 shadow-xl overflow-hidden flex flex-col h-[600px]">
//             <div className="p-6 border-b flex justify-between items-center bg-white sticky top-0 z-10">
//               <div>
//                 <h3 className="text-xl font-black text-gray-800">
//                   Excel Import Queue
//                 </h3>
//                 <p className="text-sm text-gray-400 font-medium">
//                   {excelSubjects.length} subjects pending
//                 </p>
//               </div>
//               <div className="flex gap-2">
//                 <label className="cursor-pointer bg-blue-50 text-blue-600 p-3 rounded-xl hover:bg-blue-100 transition">
//                   <FileUp size={20} />
//                   <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
//                     <h3 className="text-lg font-semibold mb-4">
//                       Upload Subjects via Excel
//                     </h3>

//                     <input
//                       type="file"
//                       accept=".xlsx,.xls"
//                       onChange={handleExcelUpload}
//                       disabled={loading}
//                       className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-4"
//                     />

//                     {loading && (
//                       <p className="text-blue-600 mt-2">
//                         Uploading Excel file...
//                       </p>
//                     )}
//                   </div>
//                 </label>
//                 <button
//                   onClick={handleDeleteAll}
//                   className="bg-red-50 text-red-500 p-3 rounded-xl hover:bg-red-100"
//                 >
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             </div>

//             <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-gray-50/50">
//               {excelSubjects.map((sub) => {
//                 const isSelected = selectedSubjects.some(
//                   (s) => s._id === sub._id,
//                 );
//                 return (
//                   <div
//                     key={sub._id}
//                     onClick={() =>
//                       setSelectedSubjects((prev) =>
//                         isSelected
//                           ? prev.filter((s) => s._id !== sub._id)
//                           : [...prev, sub],
//                       )
//                     }
//                     className={`group flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${isSelected ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100" : "bg-white border-transparent hover:border-blue-200"}`}
//                   >
//                     <div
//                       className={`p-2 rounded-lg ${isSelected ? "bg-white/20" : "bg-blue-50"}`}
//                     >
//                       {isSelected ? (
//                         <CheckSquare size={20} />
//                       ) : (
//                         <Square size={20} className="text-blue-300" />
//                       )}
//                     </div>
//                     <div className="flex-1">
//                       <p
//                         className={`font-bold ${isSelected ? "text-white" : "text-gray-800"}`}
//                       >
//                         {sub.subjectName}
//                       </p>
//                       <p
//                         className={`text-xs ${isSelected ? "text-blue-100" : "text-gray-400"}`}
//                       >
//                         {sub.subjectCode}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {selectedSubjects.length > 0 && (
//               <div className="p-6 bg-white border-t flex gap-4">
//                 <button
//                   onClick={handleDeleteSelected}
//                   className="flex-1 bg-red-100 text-red-600 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-red-200 transition"
//                 >
//                   Delete Selected
//                 </button>
//                 <button
//                   onClick={handleBulkCreate}
//                   className="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
//                 >
//                   Create {selectedSubjects.length} Subjects
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Existing Subjects Table... */}
//     </div>
//   );
// };

// export default ManageSubjects;
import React, { useEffect, useState, useContext } from "react";
import { fetchDataFromApi, postData } from "../../utils/api";
import axios from "axios";
import {
  PlusCircle,
  FileUp,
  ListChecks,
  Eye,
  Trash2,
  X,
  CheckSquare,
  Square,
} from "lucide-react";
import { MyContext } from "../../App";

const apiUrl = import.meta.env.VITE_API_URL;

const ManageSubjects = () => {
  const context = useContext(MyContext);
  const [semester, setSemester] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjects, setSubjects] = useState([]); // Enrolled (Live) subjects
  const [loading, setLoading] = useState(false);
  const [showEnrolled, setShowEnrolled] = useState(false);

  const [excelSubjects, setExcelSubjects] = useState([]); // Pending Queue
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const session =
    currentMonth <= 6
      ? `${currentYear}-01_${currentYear}-06`
      : `${currentYear}-07_${currentYear}-12`;

  const fetchUploadedSubjects = async () => {
    const res = await fetchDataFromApi("/api/hod/get-uploaded-subjects");
    if (res?.success) setExcelSubjects(res.data || []);
  };

  const getSubjects = async () => {
    if (!semester) return;
    setLoading(true);
    try {
      const res = await fetchDataFromApi(
        `/api/hod/subjects/${semester}?session=${encodeURIComponent(session)}`,
      );
      setSubjects(res?.data || []);
    } catch {
      setSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSubjects();
    fetchUploadedSubjects();
  }, [semester]);

  // --- DELETE HANDLERS ---

  // 1. Delete Live Enrolled Subject (Side Panel)
  const handleDeleteEnrolled = async (id) => {
    if (!window.confirm("Are you sure you want to delete this live subject?"))
      return;
    try {
      const res = await axios.delete(`${apiUrl}/api/hod/delete-subject/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      if (res.data.success) {
        context?.openAlertBox("success", "Subject deleted from database");
        getSubjects(); // Refresh the list
      }
    } catch (err) {
      context?.openAlertBox("error", "Failed to delete subject");
    }
  };

  // 2. Delete Single Subject from Queue (Right List)
  const handleDeleteFromQueue = async (id) => {
    try {
      const res = await axios.delete(
        `${apiUrl}/api/hod/delete-uploaded-subject/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        },
      );
      if (res.data.success) {
        setExcelSubjects((prev) => prev.filter((s) => s._id !== id));
        setSelectedSubjects((prev) => prev.filter((s) => s._id !== id));
      }
    } catch (err) {
      context?.openAlertBox("error", "Failed to remove from queue");
    }
  };
  const handleDeleteSelected = async () => {
    if (
      !window.confirm(
        `Delete ${selectedSubjects.length} selected subjects from queue?`,
      )
    )
      return;

    try {
      // Option A: If your backend supports bulk delete
      const ids = selectedSubjects.map((s) => s._id);
      const res = await axios.post(
        `${apiUrl}/api/hod/delete-multiple-uploaded`,
        { ids },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        },
      );

      if (res.data.success) {
        context?.openAlertBox("success", "Selected subjects removed");
        fetchUploadedSubjects();
        setSelectedSubjects([]);
      }
    } catch (err) {
      context?.openAlertBox("error", "Failed to delete selected items");
    }
  };
  const handleDeleteAllQueue = async () => {
    if (!window.confirm("Clear all uploaded subjects from queue?")) return;
    try {
      const res = await axios.delete(
        `${apiUrl}/api/hod/delete-all-uploaded-subjects`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        },
      );
      if (res.data.success) {
        context?.openAlertBox("success", "Queue cleared");
        setExcelSubjects([]);
        setSelectedSubjects([]);
      }
    } catch (err) {
      context?.openAlertBox("error", "Failed to clear queue");
    }
  };

  // --- LOGIC HANDLERS ---

  const toggleSelectAll = () => {
    if (selectedSubjects.length === excelSubjects.length) {
      setSelectedSubjects([]);
    } else {
      setSelectedSubjects(excelSubjects);
    }
  };

  const handleExcelUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post(
        `${apiUrl}/api/hod/upload-subject-excel`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        },
      );
      if (res.data.success) {
        if (res.data.count == 0) {
          context?.openAlertBox(
            "error",
            "Subject already present with same subject code and name",
          );
        } else {
          context?.openAlertBox(
            "success",
            `${res.data.count} subjects added to queue`,
          );
          fetchUploadedSubjects();
        }
      }
    } catch {
      context?.openAlertBox("error", "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!semester)
      return context?.openAlertBox("error", "Select a semester first.");
    try {
      const res = await postData("/api/hod/create-subject", {
        semester,
        session,
        subjectName,
        subjectCode,
      });
      if (res?.success) {
        context?.openAlertBox("success", "Subject added successfully");
        setSubjectName("");
        setSubjectCode("");
        getSubjects();
      }
    } catch (err) {
      context?.openAlertBox("error", "Error connecting to server");
    }
  };

  const handleBulkCreate = async () => {
    // if (!semester || selectedSubjects.length === 0) return;
        if(!semester || selectedSubjects.length === 0)
    {
      context?.openAlertBox("error", "Select semester to create");
      return;
    }
    setLoading(true);
    try {
      const payload = selectedSubjects.map((s) => ({
        subjectName: s.subjectName,
        subjectCode: s.subjectCode,
      }));
      const res = await postData("/api/hod/bulk-create-subjects", {
        semester,
        session,
        subjects: payload,
      });
      if (res?.success) {
        context?.openAlertBox(
          "success",
          `Created ${res.createdCount} subjects`,
        );
        const createdIds = selectedSubjects.map((s) => s._id);
        setExcelSubjects((prev) =>
          prev.filter((s) => !createdIds.includes(s._id)),
        );
        setSelectedSubjects([]);
        getSubjects();
      }
    } catch (err) {
      context?.openAlertBox("danger", "Bulk creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 bg-gray-50 min-h-screen relative overflow-hidden">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">
            Manage Subjects
          </h2>
          <p className="text-gray-500 font-medium text-sm">
            Organize curriculum and bulk import
          </p>
        </div>
        <div className="bg-white border border-gray-200 px-5 py-2 rounded-2xl shadow-sm flex flex-col items-end">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Current Session
          </span>
          <span className="text-blue-600 font-bold">
            {session.replace("_", " / ")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: CONTROLS */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-[1.5rem] border border-gray-200 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase mb-3 block">
              Step 1: Target Semester
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full bg-gray-50 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 font-bold text-gray-700 outline-none mb-4"
            >
              <option value="">Choose Semester</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={s}>
                  Semester {s}
                </option>
              ))}
            </select>
            {semester && (
              <button
                onClick={() => setShowEnrolled(true)}
                className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-100 transition-colors"
              >
                <Eye size={16} /> View Enrolled Subjects
              </button>
            )}
          </div>

          {/* Quick Add Form */}
          <div className="bg-white p-6 rounded-[1.5rem] border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <PlusCircle size={18} className="text-green-500" /> Quick Add
            </h3>
            <form onSubmit={handleManualSubmit} className="space-y-3">
              <input
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="Subject Name"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm"
                required
              />
              <input
                value={subjectCode}
                onChange={(e) => setSubjectCode(e.target.value)}
                placeholder="Subject Code"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm"
                required
              />
              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold text-sm"
              >
                Create Subject
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: UPLOAD QUEUE */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-[1.5rem] border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[550px]">
            <div className="p-5 border-b bg-white">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <ListChecks size={18} className="text-blue-600" /> Import
                    Queue
                  </h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">
                    {excelSubjects.length} Pending
                  </p>
                </div>
                <div className="flex gap-2">
                  {excelSubjects.length > 0 && (
                    <button
                      onClick={toggleSelectAll}
                      className="flex items-center gap-1.5 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition font-bold text-xs"
                    >
                      {selectedSubjects.length === excelSubjects.length ? (
                        <CheckSquare size={14} />
                      ) : (
                        <Square size={14} />
                      )}{" "}
                      Select All
                    </button>
                  )}
                  <button
                    onClick={handleDeleteAllQueue}
                    className="flex items-center gap-1.5 text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg font-bold text-xs"
                  >
                    <Trash2 size={14} /> Clear All
                  </button>
                </div>
              </div>
              <div className="relative group">
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleExcelUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="border-2 border-dashed border-gray-100 group-hover:border-blue-400 group-hover:bg-blue-50/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2">
                  <FileUp
                    size={24}
                    className="text-gray-400 group-hover:text-blue-500"
                  />
                  <span className="text-sm font-bold text-gray-500">
                    {loading ? "Processing..." : "Upload Excel Spreadsheet"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50/30">
              {excelSubjects.map((sub) => {
                const isSelected = selectedSubjects.some(
                  (s) => s._id === sub._id,
                );
                return (
                  <div
                    key={sub._id}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${isSelected ? "bg-blue-600 border-blue-600" : "bg-white border-gray-100 hover:border-blue-200"}`}
                  >
                    <div
                      onClick={() =>
                        setSelectedSubjects((prev) =>
                          isSelected
                            ? prev.filter((s) => s._id !== sub._id)
                            : [...prev, sub],
                        )
                      }
                      className="flex-1 flex items-center gap-4 cursor-pointer min-w-0"
                    >
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border ${isSelected ? "bg-white text-blue-600 border-white" : "border-gray-300"}`}
                      >
                        {isSelected && (
                          <span className="font-black text-xs">✓</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`font-bold truncate text-sm ${isSelected ? "text-white" : "text-gray-800"}`}
                        >
                          {sub.subjectName}
                        </p>
                        <p
                          className={`text-[10px] font-bold ${isSelected ? "text-blue-100" : "text-gray-400"}`}
                        >
                          CODE: {sub.subjectCode}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteFromQueue(sub._id)}
                      className={`p-2 rounded-lg ${isSelected ? "text-blue-200 hover:text-white" : "text-gray-400 hover:text-red-500 hover:bg-red-50"}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            {selectedSubjects.length > 0 && (
              <div className="p-4 bg-white border-t flex gap-3">
                <button
                  onClick={() => setSelectedSubjects([])}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold text-xs uppercase"
                >
                  Deselect
                </button>
                <button
                  onClick={handleBulkCreate}
                  className="flex-[2] bg-blue-600 text-white py-3 rounded-xl font-bold text-xs uppercase"
                >
                  Create {selectedSubjects.length} Selected
                </button>
                <button
                  onClick={handleDeleteSelected}
                  className="flex-1 bg-red-50 text-red-600 py-3 rounded-xl font-bold text-xs uppercase hover:bg-red-100"
                >
                  Delete ({selectedSubjects.length})
                </button>

               
              </div>
            )}

            {/* OVERLAY PANEL: Enrolled Subjects View */}
            {showEnrolled && (
              <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm">
                <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                  <div className="p-6 border-b flex justify-between items-center bg-gray-900 text-white">
                    <div>
                      <h3 className="text-xl font-black">Enrolled Subjects</h3>
                      <p className="text-xs text-gray-400 font-bold uppercase">
                        Semester {semester}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowEnrolled(false)}
                      className="p-2 hover:bg-white/10 rounded-full"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {subjects.length === 0 ? (
                      <div className="py-20 text-center text-gray-400 italic">
                        No live subjects found.
                      </div>
                    ) : (
                      subjects.map((sub, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex justify-between items-center group"
                        >
                          <div>
                            <p className="font-bold text-gray-800">
                              {sub.subjectName}
                            </p>
                            <p className="text-[10px] font-black text-blue-500 uppercase">
                              {sub.subjectCode}
                            </p>
                          </div>
                          {/* SWAPPED: Live Badge for Delete Button */}
                          <button
                            onClick={() => handleDeleteEnrolled(sub._id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-100 md:opacity-0 group-hover:opacity-100"
                            title="Delete Subject"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-6 border-t bg-gray-50">
                    <button
                      onClick={() => setShowEnrolled(false)}
                      className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-bold"
                    >
                      Close View
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSubjects;
