import React, { useEffect, useState } from "react";
import { fetchDataFromApi, deleteData, editData } from "../../utils/api.js";
import { useNavigate } from "react-router-dom";

const ViewFaculties = () => {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [assignments, setAssignments] = useState({});
  const [loadingAssignments, setLoadingAssignments] = useState(false);

  const [editing, setEditing] = useState(false);
  const [editDataState, setEditDataState] = useState({
    name: "",
    email: "",
    mobile: "",
    department: "",
  });

  // Load all faculties
  useEffect(() => {
    const loadFaculties = async () => {
      try {
        const res = await fetchDataFromApi("/api/hod/all-faculties");
        if (res?.success) setFaculties(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadFaculties();
  }, []);

  // Open slide panel for faculty
  const openPanel = async (faculty) => {
    setSelectedFaculty(faculty);
    setEditing(false);
    setEditDataState({
      name: faculty.name,
      email: faculty.email,
      mobile: faculty.mobile || "",
      department: faculty.department || "",
    });

    if (!assignments[faculty._id]) {
      try {
        setLoadingAssignments(true);
        const res = await fetchDataFromApi(
          `/api/hod/faculty-classes/${faculty._id}`,
        );
        if (res?.success)
          setAssignments((prev) => ({ ...prev, [faculty._id]: res.data }));
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingAssignments(false);
      }
    }
  };

  const closePanel = () => {
    setSelectedFaculty(null);
    setEditing(false);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditDataState((prev) => ({ ...prev, [name]: value }));
  };

  // Update faculty using editData helper
  const handleSaveEdit = async () => {
    if (!selectedFaculty) return;
    try {
      setLoading(true);
      const result = await editData(
        `/api/hod/faculty/${selectedFaculty._id}`,
        editDataState,
      );

      // Axios returns full response, use data property
      const updatedFaculty = result?.data?.data || editDataState;

      if (result?.status === 200 || result?.data?.success) {
        // Update locally
        setFaculties((prev) =>
          prev.map((f) =>
            f._id === selectedFaculty._id ? { ...f, ...updatedFaculty } : f,
          ),
        );
        setSelectedFaculty((prev) => ({ ...prev, ...updatedFaculty }));
        setEditing(false);
      } else {
        alert(result?.data?.message || "Update failed");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Error updating faculty");
    } finally {
      setLoading(false);
    }
  };

  // Delete faculty using deleteData helper
  const handleDeleteFaculty = async (id) => {
    if (!window.confirm("Are you sure you want to delete this faculty?"))
      return;

    try {
      const result = await deleteData(`/api/hod/faculty/${id}`);
      if (result?.success) {
        setFaculties((prev) => prev.filter((f) => f._id !== id));
        setSelectedFaculty(null);
        alert(result.message || "Faculty deleted successfully");
      } else {
        alert(result?.message || "Delete failed");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting faculty");
    }
  };

  const groupedFaculties = faculties.reduce((acc, faculty) => {
    const letter = faculty.name?.[0]?.toUpperCase() || "Other";
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(faculty);
    return acc;
  }, {});

  if (loading)
    return (
      <div className="flex justify-center items-center h-[50vh]">
        Loading Faculties...
      </div>
    );
  return (
    <div className="p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Faculty Directory</h2>
        <button
          onClick={() => navigate("/hod/create-faculty")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Faculty
        </button>
      </div>

      {!faculties.length ? (
        <div className="text-center mt-10 text-gray-500">
          No Faculties Found.
        </div>
      ) : (
        Object.keys(groupedFaculties)
          .sort()
          .map((letter) => (
            <div key={letter} className="mb-8">
              <h3 className="text-lg font-semibold mb-4">{letter}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedFaculties[letter].map((faculty) => (
                  <div
                    key={faculty._id}
                    className="bg-white border rounded-xl p-5 hover:shadow-lg transition"
                  >
                    <h4 className="text-lg font-semibold">{faculty.name}</h4>
                    <p className="text-sm text-gray-600">{faculty.email}</p>
                    <p className="text-sm text-gray-500">
                      Department: {faculty.department || "-"}
                    </p>
                    <button
                      onClick={() => openPanel(faculty)}
                      className="text-blue-600 mt-3 font-medium"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
      )}
    </div>
  );
};

export default ViewFaculties;
