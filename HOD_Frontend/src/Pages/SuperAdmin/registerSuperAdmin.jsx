// import React, { useState, useContext } from "react";
// import { Button, CircularProgress } from "@mui/material";
// import { useNavigate, Link } from "react-router-dom";
// import { postData } from "../../utils/api.js";
// import { MyContext } from "../../App.jsx";

// const SECRET_TOKEN = import.meta.env.VITE_SUPER_HOD_SECRET; // must match backend token

// const RegisterSuperAdmin = () => {
//   const context = useContext(MyContext);
//   const navigate = useNavigate();

//  const [formFields, setFormFields] = useState({
//   name: "",
//   email: "",
//   password: "",
//   securityKey: "",  // ✅ matches backend
// });

//   const [isLoading, setIsLoading] = useState(false);

//   const onChangeInput = (e) => {
//     const { name, value } = e.target;
//     setFormFields((prev) => ({ ...prev, [name]: value }));
//   };

//   const validValue = Object.values(formFields).every(Boolean);

//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     setIsLoading(true);
//     const res = await postData("/api/superhod/register", formFields);

//     if (res.success) {
//       // Only show green for actual success
//       context.openAlertBox("success", res.message);
//       navigate("/login");
//     } else {
//       // Show red for errors
//       context.openAlertBox("error", res.message);
//     }
//   } catch (err) {
//     context.openAlertBox("error", "Something went wrong");
//     console.log(err);
//   } finally {
//     setIsLoading(false);
//   }
// };

//   return (
//     <section className="min-h-screen w-full flex flex-col items-center justify-center">
//       <h2 className="text-2xl font-bold mb-6">SuperAdmin Registration</h2>

//       <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
//         <input
//           name="name"
//           value={formFields.name}
//           onChange={onChangeInput}
//           placeholder="Full Name"
//           className="border p-3"
//         />
//         <input
//           name="email"
//           value={formFields.email}
//           onChange={onChangeInput}
//           placeholder="Email"
//           className="border p-3"
//         />
//         <input
//           type="password"
//           name="password"
//           value={formFields.password}
//           onChange={onChangeInput}
//           placeholder="Password"
//           className="border p-3"
//         />
//       <input
//   type="password"
//   name="securityKey"
//   value={formFields.securityKey}
//   onChange={onChangeInput}
//   placeholder="Secret Token"
//   className="border p-3"
// />

//         <Button
//           disabled={!validValue || isLoading}
//           type="submit"
//           variant="contained"
//         >
//           {isLoading ? <CircularProgress size={24} /> : "Register"}
//         </Button>
//       </form>

//       <p className="mt-4">
//         Already registered? <Link to="/login" className="text-blue-500">Login</Link>
//       </p>
//     </section>
//   );
// };

// export default RegisterSuperAdmin;
import React, { useState, useContext } from "react";
import { Button, CircularProgress } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import { postData } from "../../utils/api.js";
import { MyContext } from "../../App.jsx";

const RegisterSuperAdmin = () => {
  const context = useContext(MyContext);
  const navigate = useNavigate();

  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: "",
    securityKey: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const validValue = Object.values(formFields).every(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      const res = await postData("/api/superhod/register", formFields);

      if (res.success) {
        context.openAlertBox("success", res.message);
        navigate("/login");
      } else {
        context.openAlertBox("error", res.message);
      }
    } catch (err) {
      context.openAlertBox("error", "Something went wrong");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center relative px-4">

      {/* Background */}
      <img
        src="/maxresdefault.jpg"
        className="fixed inset-0 w-full h-full object-cover opacity-60"
        alt="background"
      />

      {/* Glass Card */}
      <div className="relative z-50 w-full max-w-md bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl border border-white/70 p-8">

        <h2 className="text-center text-[30px] font-[800] mb-6">
          Create <span className="text-primary">SuperAdmin</span> Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            name="name"
            value={formFields.name}
            onChange={onChangeInput}
            placeholder="Full Name"
            className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
          />

          <input
            name="email"
            value={formFields.email}
            onChange={onChangeInput}
            placeholder="Email"
            className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
          />

          <input
            type="password"
            name="password"
            value={formFields.password}
            onChange={onChangeInput}
            placeholder="Password"
            className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
          />

          <input
            type="password"
            name="securityKey"
            value={formFields.securityKey}
            onChange={onChangeInput}
            placeholder="Secret Token"
            className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
          />

          <Button
            disabled={!validValue || isLoading}
            type="submit"
            variant="contained"
            className="!mt-2 !py-1  !text-[18px] !text-white !rounded-lg !bg-slate-800 hover:!bg-slate-900"
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : "Register"}
          </Button>
        </form>

        <p className="mt-5 text-center text-[14px]">
          Already registered?{" "}
          <Link to="/login"   className="!mt-2 !px-4 !py-2 !text-[18px] !text-white !rounded-lg !bg-slate-800 hover:!bg-slate-900"
        >
            Login
          </Link>
        </p>

      </div>
    </section>
  );
};

export default RegisterSuperAdmin;