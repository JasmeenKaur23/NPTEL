// import React, { useEffect, useState, useContext } from "react";
// import { fetchDataFromApi } from "../../utils/api";
// import axios from "axios";
// import { MyContext } from "../../App"; // use your context here

// const apiUrl = import.meta.env.VITE_API_URL;

// const UploadStudents = () => {
//   const context = useContext(MyContext);

//   const [classes, setClasses] = useState([]);
//   const [classId, setClassId] = useState("");
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
// const currentYear = new Date().getFullYear();

// const years = Array.from({ length: currentYear - 2018 }, (_, i) => 2019 + i);

// const [selectedYear, setSelectedYear] = useState(currentYear);
// const [selectedHalf, setSelectedHalf] = useState("odd");

// const session =
//   selectedHalf === "odd"
//     ? `${selectedYear}-01_${selectedYear}-06`
//     : `${selectedYear}-07_${selectedYear}-12`;
//  useEffect(() => {
//   fetchClasses();
// }, [session]);
//  const fetchClasses = async () => {
//   const result = await fetchDataFromApi(
//     `/api/faculty/view-classes?session=${encodeURIComponent(session)}`
//   );

//   if (result?.success) setClasses(result.data);
// };
//   const handleFileChange = (e) => {
//     const selected = e.target.files[0];
//     if (!selected) return;

//     if (!selected.name.endsWith(".xlsx")) {
//       context?.openAlertBox("error", "Only Excel (.xlsx) files allowed");
//       return;
//     }

//     setFile(selected);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!classId) {
//       context?.openAlertBox("error", "Please select a class");
//       return;
//     }

//     if (!file) {
//       context?.openAlertBox("error", "Please upload Excel file");
//       return;
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//      formData.append("file", file);
// formData.append("classId", classId);
// formData.append("session", session);   // 🔥 THIS LINE FIXES ERROR

//       const res = await axios.post(
//         `${apiUrl}/api/faculty/upload-students`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (res.data.success) {
//         context?.openAlertBox("success", "Students uploaded successfully");
//         setFile(null);
//         setClassId("");
//       } else {
//         context?.openAlertBox("error", res.data.message || "Upload failed");
//       }

//     } catch (error) {
//       console.error(error);
//       context?.openAlertBox("error", "Upload failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-8 max-w-xl mx-auto bg-white rounded-xl shadow">
//       <h2 className="text-2xl font-bold mb-6 text-center">Upload Students</h2>
// <select
//   value={selectedYear}
//   onChange={(e) => setSelectedYear(Number(e.target.value))}
//   className="border px-3 py-2 mr-2"
// >
//   {years.map((yr) => (
//     <option key={yr} value={yr}>{yr}</option>
//   ))}
// </select>

// <select
//   value={selectedHalf}
//   onChange={(e) => setSelectedHalf(e.target.value)}
//   className="border px-3 py-2"
// >
//   <option value="odd">Jan–Jun</option>
//   <option value="even">Jul–Dec</option>
// </select>
//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* CLASS SELECT */}
//         <div>
//           <label className="block mb-2 font-medium">Select Class</label>
//           <select
//             value={classId}
//             onChange={(e) => setClassId(e.target.value)}
//             className="w-full border rounded px-3 py-2"
//           >
//             <option value="">Select Class</option>
//             {classes.map((cls) => (
//               <option key={cls._id} value={cls._id}>
//                 {cls.subject} | Sem {cls.semester} | Sec {cls.section}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* FILE UPLOAD */}
//         <div>
//           <label className="block mb-2 font-medium">Upload Excel File</label>
//           <input
//             type="file"
//             accept=".xlsx"
//             onChange={handleFileChange}
//             className="w-full border rounded px-3 py-2"
//           />
//           {file && (
//             <p className="text-sm text-green-600 mt-2">Selected: {file.name}</p>
//           )}
//         </div>

//         {/* SUBMIT BUTTON */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full py-2 rounded text-white font-semibold ${
//             loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {loading ? "Uploading..." : "Upload Students"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UploadStudents;

import React, { useEffect, useState, useContext } from "react";
import { fetchDataFromApi } from "../../utils/api";
import axios from "axios";
import { MyContext } from "../../App";

const apiUrl = import.meta.env.VITE_API_URL;

const UploadStudents = ({ classId: propClassId, session: propSession }) => {
  const context = useContext(MyContext);

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Use passed props (no local year/half selector)
  const session = propSession;

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!selected.name.endsWith(".xlsx")) {
      context?.openAlertBox("error", "Only Excel (.xlsx) files allowed");
      return;
    }

    setFile(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!propClassId) {
      context?.openAlertBox("error", "Class ID is missing");
      return;
    }

    if (!file) {
      context?.openAlertBox("error", "Please upload Excel file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("classId", propClassId);
      formData.append("session", session);

      const res = await axios.post(
        `${apiUrl}/api/faculty/upload-students`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        context?.openAlertBox("success", "Students uploaded successfully!");
        setFile(null);
      } else {
        context?.openAlertBox("error", res.data.message || "Upload failed");
      }
    } catch (error) {
      console.error(error);
      context?.openAlertBox("error", "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Enroll Students</h2>
      
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-6 text-sm">
        <strong>Required Excel Format:</strong><br />
        • First row should have headers: <code>rollNo</code> and <code>name</code><br />
        • Only these two columns are needed<br />
        • Example: rollNo → 101, name → "Rahul Sharma"
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 font-medium">Upload Excel File (.xlsx)</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={handleFileChange}
            className="w-full border rounded px-4 py-3"
          />
          {file && <p className="text-green-600 mt-2 text-sm">Selected: {file.name}</p>}
        </div>

        <button
          type="submit"
          disabled={loading || !file}
          className={`w-full py-3 rounded-xl text-white font-semibold transition-all ${
            loading ? "bg-gray-400" : "bg-emerald-600 hover:bg-emerald-700"
          }`}
        >
          {loading ? "Uploading Students..." : "Upload Students"}
        </button>
      </form>
    </div>
  );
};

export default UploadStudents;