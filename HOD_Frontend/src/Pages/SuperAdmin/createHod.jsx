// import React, { useContext, useState } from "react";
// import Button from "@mui/material/Button";
// import CircularProgress from "@mui/material/CircularProgress";
// import { Link, useNavigate } from "react-router-dom";
// import { MyContext } from "../../App.jsx";
// import { postData } from "../../utils/api.js";

// const CreateHod = () => {
//   const [formFields, setFormFields] = useState({
//   name: "",
//   email: "",
//   password: "",
//   mobile: "",
//   securityKey: "", // add this
// });
//   const [isLoading, setIsLoading] = useState(false);
//   const [isPasswordShow, setIsPasswordShow] = useState(false);

//   const context = useContext(MyContext);
//   const navigate = useNavigate();
//   const isFormValid = Object.values(formFields).every(Boolean);

//   const onChangeInput = (e) => {
//     const { name, value } = e.target;
//     setFormFields((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isFormValid) {
//       context.openAlertBox("error", "Please fill all fields");
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const res = await postData("/api/superhod/create-hod", formFields, {
//         headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
//       });

//       if (res?.success) {
//         context.openAlertBox("success", res.message || "HOD created successfully!");
//         navigate("/"); // Go back to dashboard
//       } else {
//         context.openAlertBox("error", res?.message || "Failed to create HOD");
//       }
//     } catch (err) {
//       console.log(err);
//       context.openAlertBox("error", "Something went wrong");
//     } finally {
//       setIsLoading(false);
//     }
//   };
// return (
//   <section className="min-h-screen w-full flex items-center justify-center relative px-4">

//     {/* Background */}
//     <img
//       src="/maxresdefault.jpg"
//       className="fixed inset-0 w-full h-full object-cover opacity-60"
//       alt="background"
//     />

//     {/* Glass Card */}
//     <div className="relative z-50 md:w-[600px] w-full bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl border border-white/70 p-8">

    

//       <h1 className="text-center font-[800] text-[22px] sm:text-[36px] mb-4">
//         Create New HOD <br />
//         <span className="text-primary">Fill Details Below</span>
//       </h1>

//       <form onSubmit={handleSubmit} className="w-full mt-4">

//         {/* Name */}
//         <div className="mb-4">
//           <h4 className="text-[14px] font-[500] mb-2">Full Name</h4>
//           <input
//             type="text"
//             name="name"
//             value={formFields.name}
//             onChange={onChangeInput}
//             placeholder="Enter full name"
//             className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
//             disabled={isLoading}
//           />
//         </div>

//         {/* Email */}
//         <div className="mb-4">
//           <h4 className="text-[14px] font-[500] mb-2">Email</h4>
//           <input
//             type="email"
//             name="email"
//             value={formFields.email}
//             onChange={onChangeInput}
//             placeholder="name@company.com"
//             className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
//             disabled={isLoading}
//           />
//         </div>

//         {/* Password */}
//         <div className="mb-4">
//           <h4 className="text-[14px] font-[500] mb-2">Password</h4>

//           <div className="relative">
//             <input
//               type={isPasswordShow ? "text" : "password"}
//               name="password"
//               value={formFields.password}
//               onChange={onChangeInput}
//               placeholder="Enter password"
//               className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
//               disabled={isLoading}
//             />

//             <Button
//               onClick={() => setIsPasswordShow(!isPasswordShow)}
//               className="!absolute !text-gray-600 top-[5px] right-[8px] !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
//             >
//               {isPasswordShow ? <span>🙈</span> : <span>👁️</span>}
//             </Button>
//           </div>
//         </div>

//         {/* Security Key */}
//         <div className="mb-4">
//           <h4 className="text-[14px] font-[500] mb-2">Security Key</h4>
//           <input
//             type="text"
//             name="securityKey"
//             value={formFields.securityKey}
//             onChange={onChangeInput}
//             placeholder="Enter security key"
//             className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
//             disabled={isLoading}
//           />
//         </div>

//         {/* Mobile */}
//         <div className="mb-6">
//           <h4 className="text-[14px] font-[500] mb-2">Mobile</h4>
//           <input
//             type="text"
//             name="mobile"
//             value={formFields.mobile}
//             onChange={onChangeInput}
//             placeholder="Enter mobile number"
//             className="w-full h-[50px] px-4 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900 bg-white/80"
//             disabled={isLoading}
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={!isFormValid || isLoading}
//           className="w-full bg-slate-800 text-white font-medium py-3 rounded-lg hover:bg-slate-900 transition-all"
//         >
//           {isLoading ? <CircularProgress color="inherit" /> : "Create HOD"}
//         </button>

//       </form>

//     </div>
//   </section>
// );
// //   return (
// //     <section className="min-h-screen w-full top-0 left-0">
// //       <div className="loginBox card md:w-[600px] w-full h-auto pb-24 relative z-50 mx-auto pt-24">
// //         <div className="text-center"><img src="/icon.svg" className="m-auto" alt="icon" /></div>
// //         <h1 className="text-center font-[800] mt-4 text-[18px] sm:text-[37px]">
// //           Create New HOD <br />
// //           <span className="!text-primary">Fill Details Below</span>
// //         </h1>

// //         <form onSubmit={handleSubmit} className="w-full mt-3 px-8">
// //           {/* Name */}
// //           <div className="mb-4 form-group w-full">
// //             <h4 className="text-[14px] font-[500] mb-2">Full Name</h4>
// //             <input
// //               type="text"
// //               name="name"
// //               value={formFields.name}
// //               onChange={onChangeInput}
// //               placeholder="Enter full name"
// //               className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900"
// //               disabled={isLoading}
// //             />
// //           </div>

// //           {/* Email */}
// //           <div className="mb-4 form-group w-full">
// //             <h4 className="text-[14px] font-[500] mb-2">Email</h4>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formFields.email}
// //               onChange={onChangeInput}
// //               placeholder="name@company.com"
// //               className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900"
// //               disabled={isLoading}
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="mb-4">
// //             <h4 className="text-[14px] font-[500] mb-2">Password</h4>
// //             <div className="relative w-full">
// //               <input
// //                 type={isPasswordShow ? "text" : "password"}
// //                 name="password"
// //                 value={formFields.password}
// //                 onChange={onChangeInput}
// //                 placeholder="Enter password"
// //                 className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900"
// //                 disabled={isLoading}
// //               />
// //               <Button
// //                 onClick={() => setIsPasswordShow(!isPasswordShow)}
// //                 className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
// //               >
// //                 {isPasswordShow ? <span>🙈</span> : <span>👁️</span>}
// //               </Button>
// //             </div>
// //           </div>
// //           <div className="mb-4 form-group w-full">
// //   <h4 className="text-[14px] font-[500] mb-2">Security Key</h4>
// //   <input
// //     type="text"
// //     name="securityKey"
// //     value={formFields.securityKey}
// //     onChange={onChangeInput}
// //     placeholder="Enter security key"
// //     className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900"
// //     disabled={isLoading}
// //   />
// // </div>

// //           {/* Mobile */}
// //           <div className="mb-4 form-group w-full">
// //             <h4 className="text-[14px] font-[500] mb-2">Mobile</h4>
// //             <input
// //               type="text"
// //               name="mobile"
// //               value={formFields.mobile}
// //               onChange={onChangeInput}
// //               placeholder="Enter mobile number"
// //               className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900"
// //               disabled={isLoading}
// //             />
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={!isFormValid || isLoading}
// //             className="w-full bg-slate-800 text-white font-medium py-2 rounded-lg transition-colors"
// //           >
// //             {isLoading ? <CircularProgress color="inherit" /> : "Create HOD"}
// //           </button>
// //         </form>
// //       </div>
// //     </section>
// //   );
// };

// export default CreateHod;
import React, { useContext, useState } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { MyContext } from "../../App.jsx";
import { postData } from "../../utils/api.js";
import { User, Mail, Lock, Key, Phone, ShieldCheck, Eye, EyeOff } from "lucide-react";

const CreateHod = ({ onSuccess }) => {
  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    securityKey: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);

  const context = useContext(MyContext);
  const isFormValid = Object.values(formFields).every(Boolean);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await postData("/api/superhod/create-hod", formFields, {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      });

      if (res?.success) {
        context.openAlertBox("success", "HOD Registered Successfully!");
        if (onSuccess) onSuccess(); // This switches back to list view
      } else {
        context.openAlertBox("error", res?.message || "Failed to create HOD");
      }
    } catch (err) {
      context.openAlertBox("error", "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="h-14 w-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
          <ShieldCheck size={28} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Add Department Head</h2>
        <p className="text-gray-500">Assign a new HOD to manage department operations.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <User size={16} /> Full Name
          </label>
          <input
            name="name"
            value={formFields.name}
            onChange={onChangeInput}
            placeholder="e.g. Dr. Robert Fox"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Mail size={16} /> Email Address
          </label>
          <input
            name="email"
            type="email"
            value={formFields.email}
            onChange={onChangeInput}
            placeholder="hod@institution.edu"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        {/* Mobile */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Phone size={16} /> Contact Number
          </label>
          <input
            name="mobile"
            value={formFields.mobile}
            onChange={onChangeInput}
            placeholder="+91 00000 00000"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Lock size={16} /> Password
          </label>
          <div className="relative">
            <input
              name="password"
              type={isPasswordShow ? "text" : "password"}
              value={formFields.password}
              onChange={onChangeInput}
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setIsPasswordShow(!isPasswordShow)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {isPasswordShow ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Security Key */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Key size={16} /> Admin Security Key
          </label>
          <input
            name="securityKey"
            value={formFields.securityKey}
            onChange={onChangeInput}
            placeholder="Secret Key"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <div className="md:col-span-2 mt-4">
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : "Confirm Registration"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateHod;