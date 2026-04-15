import React, { useState, useEffect, useContext } from "react";
import { fetchDataFromApi, deleteData } from "../../utils/api";
import { MyContext } from "../../App.jsx";
import CreateHod from "./createHod.jsx"; // Your existing form
import { Plus, Trash2, UserCheck } from "lucide-react";

const ManageHodWrapper = () => {
  const [view, setView] = useState("list"); // 'list' or 'create'
  const [hods, setHods] = useState([]);
  const [loading, setLoading] = useState(false);
  const context = useContext(MyContext);

  const fetchHods = async () => {
    setLoading(true);
    try {
      const res = await fetchDataFromApi("/api/superhod/all-hods");
      if (res?.success) setHods(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === "list") fetchHods();
  }, [view]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this HOD?")) {
      const res = await deleteData(`/api/superhod/hod/delete/${id}`);
      if (res.success) {
        context.openAlertBox("success", "HOD deleted successfully");
        fetchHods();
      } else {
        context.openAlertBox("error", res.message || "Delete failed");
      }
    }
  };

  if (view === "create") {
    return (
      <div className="p-6">
        <button 
          onClick={() => setView("list")}
          className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
        >
          ← Back to HOD List
        </button>
        <CreateHod onSuccess={() => setView("list")} />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">HOD Administration</h2>
          <p className="text-gray-500 text-sm">Manage department heads and system permissions.</p>
        </div>
        <button
          onClick={() => setView("create")}
          className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
        >
          <Plus size={18} /> Create New HOD
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-20 text-gray-400">Loading HODs...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hods.map((hod) => (
            <div key={hod._id} className="group bg-gray-50 border border-gray-100 p-5 rounded-2xl flex justify-between items-center hover:bg-white hover:border-blue-200 hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                  {hod.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{hod.name}</h4>
                  <p className="text-xs text-gray-500">{hod.email}</p>
                </div>
              </div>
              
              <button
                onClick={() => handleDelete(hod._id)}
                className="p-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete HOD"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          {hods.length === 0 && (
            <div className="col-span-2 text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <UserCheck size={40} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">No HODs found. Create your first one above.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageHodWrapper;