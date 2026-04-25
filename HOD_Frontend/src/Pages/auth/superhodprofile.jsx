import React, { useEffect, useState } from "react";
import { fetchDataFromApi, postData } from "../../utils/api";

const SuperHodProfile = () => {
  const [user, setUser] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await fetchDataFromApi("/api/user/profile");
    if (res.success) {
      setUser(res.user);
      setForm({
        name: res.user.name || "",
        email: res.user.email || "",
        mobile: res.user.mobile || "",
        password: "",
      });
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      const res = await postData("/api/user/update-hod", form);

      if (res.success) {
        alert("Profile updated");
        loadProfile();
      } else {
        alert(res.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Super HOD Profile
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full border p-2 rounded"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          className="w-full border p-2 rounded"
          value={form.mobile}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="New Password (optional)"
          className="w-full border p-2 rounded"
          value={form.password}
          onChange={handleChange}
        />

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </div>
    </div>
  );
};

export default SuperHodProfile;