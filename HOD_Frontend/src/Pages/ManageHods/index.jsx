import React, { useEffect, useState } from "react";
import { fetchDataFromApi, deleteData } from "../../utils/api";

const ManageHods = () => {

  const [hods, setHods] = useState([]);
  const [loading, setLoading] = useState(false);

  const getHods = async () => {
    setLoading(true);

    const res = await fetchDataFromApi("/api/superhod/all-hods");

    if (res?.success) {
      setHods(res.data);
    }

    setLoading(false);
  };

  const deleteHod = async (id) => {

    const confirmDelete = window.confirm("Delete this HOD?");
    if (!confirmDelete) return;

    const res = await deleteData(`/api/superhod/hod/delete/${id}`);

    if (res?.success) {
      setHods((prev) => prev.filter((hod) => hod._id !== id));
    } else {
      alert(res?.message || "Failed to delete HOD");
    }

  };

  useEffect(() => {
    getHods();
  }, []);

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Manage HODs</h2>
      </div>

      {loading && (
        <p className="text-gray-500">Loading HODs...</p>
      )}

      {!loading && hods.length === 0 && (
        <p className="text-gray-500">No HODs Found</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {hods.map((hod) => (

          <div
            key={hod._id}
            className="bg-white shadow-md hover:shadow-lg transition rounded-xl p-6 border"
          >

            <div className="flex items-center gap-4 mb-4">

              <img
                src={hod.avatar || "/teacher.png"}
                alt={hod.name}
                className="w-14 h-14 rounded-full object-cover border"
              />

              <div>
                <h3 className="font-semibold text-lg">{hod.name}</h3>
                <p className="text-sm text-gray-500">{hod.email}</p>
              </div>

            </div>

            <div className="text-sm text-gray-600 space-y-1 mb-5">

              <p>
                <span className="font-medium">Designation:</span>{" "}
                {hod.designation}
              </p>

              {hod.department && (
                <p>
                  <span className="font-medium">Department:</span>{" "}
                  {hod.department}
                </p>
              )}

            </div>

            <div className="flex justify-end">

              <button
                onClick={() => deleteHod(hod._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default ManageHods;