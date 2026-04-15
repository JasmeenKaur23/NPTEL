import React, { useState, useContext } from "react";
import { User, Mail, Lock, PlusCircle, Loader2 } from "lucide-react"; // Using Lucide for modern icons
import { postData } from "../../utils/api.js";
import { MyContext } from "../../App.jsx";

const AddFacultyForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const { openAlertBox } = useContext(MyContext);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitForm = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      return openAlertBox("error", "Please fill in all fields.");
    }

    try {
      setLoading(true);
      const res = await postData("/api/hod/create-faculty", form);

      if (res?.success) {
        openAlertBox("success", "Faculty account created successfully!");
        setForm({ name: "", email: "", password: "" });
        if (onSuccess) onSuccess();
      } else {
        openAlertBox("error", res?.message || "Failed to create faculty.");
      }
    } catch (err) {
      openAlertBox("error", "Server communication error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">Add New Faculty</h2>
          <p className="text-sm text-slate-500">Create a new profile for staff members.</p>
        </div>

        <form onSubmit={submitForm} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
              <input
                name="name"
                placeholder="Dr. Jane Doe"
                value={form.name}
                onChange={handleChange}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none disabled:bg-slate-50"
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
              <input
                name="email"
                type="email"
                placeholder="jane.doe@university.edu"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none disabled:bg-slate-50"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Temporary Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none disabled:bg-slate-50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors shadow-md active:transform active:scale-[0.98]"
          >
            {loading ? (
              <Loader2 className="animate-spin size-5" />
            ) : (
              <>
                <PlusCircle className="size-5" />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFacultyForm;