// // import React, { useContext, useState } from "react";
// // import Button from "@mui/material/Button";
// // import CircularProgress from "@mui/material/CircularProgress";
// // import { Link, NavLink, useNavigate } from "react-router-dom";
// // import { CgLogIn } from "react-icons/cg";
// // import { FaRegUser } from "react-icons/fa6";
// // import { FcGoogle } from "react-icons/fc";
// // import { BsFacebook } from "react-icons/bs";
// // import Checkbox from "@mui/material/Checkbox";
// // import FormControlLabel from "@mui/material/FormControlLabel";
// // import { FaRegEye } from "react-icons/fa6";
// // import { FaRegEyeSlash } from "react-icons/fa6";
// // import { MyContext } from "../../App.jsx";
// // import { postData } from "../../utils/api.js";

// // const ChangePassword = () => {
// //   const [isLoading, setIsLoading] = useState(false);

// //   const [isPasswordShow, setIsPasswordShow] = useState(false);
// //   const [isPasswordShow2, setIsPasswordShow2] = useState(false);
// //   const [formFields, setFormFields] = useState({
// //     email: localStorage.getItem("userEmail"),

// //     newPassword: "",
// //     confirmPassword: "",
// //   });

// //   const context = useContext(MyContext);
// //   const history = useNavigate();
// //   const onChangeInput = (e) => {
// //     const { name, value } = e.target;
// //     setFormFields(() => {
// //       return {
// //         ...formFields,
// //         [name]: value,
// //       };
// //     });
// //   };

// //   const ValideValue = Object.values(formFields).every((el) => el);
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     if (formFields.newPassword === "") {
// //       context.openAlertBox("error", "please enter new Password");
// //       setIsLoading(false);
// //       return false;
// //     }

// //     if (formFields.confirmPassword === "") {
// //       context.openAlertBox("error", "please enter confirm password");
// //       setIsLoading(false);
// //       return false;
// //     }

// //     if (formFields.confirmPassword !== formFields.newPassword) {
// //       context.openAlertBox(
// //         "error",
// //         "Password and Confirm Password do not match"
// //       );
// //       setIsLoading(false);
// //       return false;
// //     }

// //     postData(`/api/faculty/reset-password`, formFields)
// //       .then((res) => {
// //         console.log(res);

// //         if (res?.error === false) {
// //           localStorage.removeItem("userEmail");
// //           localStorage.removeItem("actionType");
// //           setIsLoading(false);
// //           context.openAlertBox("success", "Password reset successfully");
// //           history("/login"); // navigate to login page if needed
// //         } else {
// //           context.openAlertBox("error", res?.message);
// //         }
// //       })
// //       .catch((err) => {
// //         console.error(err);
// //         setIsLoading(false);
// //         context.openAlertBox(
// //           "error",
// //           "Something went wrong while resetting password"
// //         );
// //       });
// //   };
// // const isGoogleUser = localStorage.getItem("signUpWithGoogle") === "true";

// //   return (
// //     <section className="min-h-screen w-full top-0 left-0 ">
// //       <header className="w-full z-50 static lg:fixed  top-0 left-0 px-4 py-3 flex items-center justify-center sm:justify-between">
// //         <Link to="/">
// //              <img
// //             className="object-contain w-[300px] flex items-center"
// //             src="/mainBanner.png"
// //             alt="logo"
// //           />
// //         </Link>

// //         <div className="hidden sm:flex items-center gap-0 ">
// //           <NavLink
// //             to="/login"
// //             end
// //             className={({ isActive }) => (isActive ? "isActive" : "")}
// //           >
// //             <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] flex gap-1 !px-5">
// //               <CgLogIn className="text-[18px]" />
// //               Login
// //             </Button>
// //           </NavLink>
// //           <NavLink
// //             to="/sign-up"
// //             end
// //             className={({ isActive }) => (isActive ? "isActive" : "")}
// //           >
// //             <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] flex gap-1 !px-5">
// //               <FaRegUser className="text-[15px]" /> Sign Up
// //             </Button>
// //           </NavLink>
// //         </div>
// //       </header>

// //       <img
// //         src="/pattern.webp"
// //         className="w-full opacity-10 fixed top-0 left-0"
// //         alt="pattern"
// //       />

// //       <div className="loginBox px-3 card md:w-[600px] w-full h-[auto] pb-24 relative z-50 mx-auto pt-5 lg:pt-24">
// //         <div className="text-center">
// //           <img src="/icon.svg" className="m-auto" alt="icon" />
// //         </div>

// //         <h1 className="text-center font-[800] mt-4 text-[18px] sm:text-[37px]">
// //           Welcome back! <br />
// //           <span className="!text-primary">
// //             {" "}
// //             You can change Your Password Here
// //           </span>
// //         </h1>

// //         <br />

// //         <br />
// //         <form onSubmit={handleSubmit} className="w-full mt-3 px-3 sm:px-3">
// //           {/* Email Field */}

// //           <div className="form-group w-full mb-4">
// //             <h4 className="text-[14px] font-[500] mb-2">New Password</h4>
// //             <div className="relative w-full">
// //               <input
// //                 id="password"
// //                 type={isPasswordShow ? "text" : "password"}
// //                 placeholder="Enter Password Here"
// //                 disabled={isLoading === true ? true : false}
// //                 value={formFields.newPassword}
// //                 name="newPassword"
// //                 onChange={onChangeInput}
// //                 className="w-full h-[50px] px-4 py-2 text-[19px] focus:outline-none focus:border-gray-900 focus:border-[3px] border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500"
// //               />
// //               <Button
// //                 onClick={() => setIsPasswordShow(!isPasswordShow)}
// //                 className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
// //               >
// //                 {isPasswordShow ? (
// //                   <FaRegEyeSlash className="text-[22px]" />
// //                 ) : (
// //                   <FaRegEye className="text-[22px]" />
// //                 )}
// //               </Button>
// //             </div>
// //           </div>
// //           <div className="mb-4">
// //             <h4 className="text-[14px] font-[500] mb-2">Confirm Password</h4>
// //             <div className="relative w-full">
// //               <input
// //                 id="password"
// //                 type={isPasswordShow2 ? "text" : "password"}
// //                 placeholder="Enter Password Here"
// //                 disabled={isLoading === true ? true : false}
// //                 value={formFields.confirmPassword}
// //                 name="confirmPassword"
// //                 onChange={onChangeInput}
// //                 className="w-full h-[50px] px-4 py-2 text-[19px] focus:outline-none focus:border-gray-900 focus:border-[3px] border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500"
// //               />
// //               <Button
// //                 onClick={() => setIsPasswordShow2(!isPasswordShow2)}
// //                 className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
// //               >
// //                 {isPasswordShow2 ? (
// //                   <FaRegEyeSlash className="text-[22px]" />
// //                 ) : (
// //                   <FaRegEye className="text-[22px]" />
// //                 )}
// //               </Button>
// //             </div>
// //           </div>

// //           {/* Remember + Forgot */}

// //           {/* Login Button */}
// //           <button
// //             type="submit"
// //             disabled={!ValideValue}
// //             className="w-full btn-blue btn-lg text-white font-medium py-2 rounded-lg transition-colors"
// //           >
// //             {isLoading === true ? (
// //               <CircularProgress color="inherit" />
// //             ) : (
// //               "Change Password"
// //             )}
// //           </button>
// //           <br />
// //           {/* Sign up link */}
// //         </form>
// //       </div>
// //     </section>
// //   );
// // };

// // export default ChangePassword;
// import React, { useContext, useState } from "react";
// import Button from "@mui/material/Button";
// import CircularProgress from "@mui/material/CircularProgress";
// import { useNavigate } from "react-router-dom";
// import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
// import { MyContext } from "../../App.jsx";
// import { postData } from "../../utils/api.js";

// const ChangePassword = () => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [isPasswordShow, setIsPasswordShow] = useState(false);
//   const [isPasswordShow2, setIsPasswordShow2] = useState(false);

//   const [formFields, setFormFields] = useState({
//     email: localStorage.getItem("userEmail"),
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const context = useContext(MyContext);
//   const navigate = useNavigate();

//   const onChangeInput = (e) => {
//     const { name, value } = e.target;
//     setFormFields((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     if (!formFields.newPassword) {
//       context.openAlertBox("error", "Enter new password");
//       setIsLoading(false);
//       return;
//     }

//     if (!formFields.confirmPassword) {
//       context.openAlertBox("error", "Confirm your password");
//       setIsLoading(false);
//       return;
//     }

//     if (formFields.newPassword !== formFields.confirmPassword) {
//       context.openAlertBox("error", "Passwords do not match");
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const res = await postData("/api/faculty/reset-password", formFields);

//       if (res?.success) {
//         // ✅ CLEANUP
//         localStorage.removeItem("userEmail");
//         localStorage.removeItem("isFirstLogin");

//         context.openAlertBox("success", "Password changed successfully");

//         // 🔥 go to dashboard (not login)
//         navigate("/");
//       } else {
//         context.openAlertBox("error", res?.message);
//       }
//     } catch (err) {
//       console.error(err);
//       context.openAlertBox("error", "Something went wrong");
//     }

//     setIsLoading(false);
//   };

//   return (
//     <section className="min-h-screen flex items-center justify-center relative px-4">
//       {/* Background */}

//       {/* Card */}
//       <div className=" bg-[#F8F9FB] text-[#1A1C1E] w-full max-h-lg max-w-lg z-50 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl p-6">

//         {/* Heading */}
//         <h2 className="text-center text-2xl sm:text-3xl font-bold mb-2">
//           Change Password
//         </h2>
//         <p className="text-center text-gray-700 mb-6 text-sm">
//           For security, please set a new password
//         </p>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* New Password */}
//           <div>
//             <label className="text-sm font-medium">New Password</label>
//             <div className="relative">
//               <input
//                 type={isPasswordShow ? "text" : "password"}
//                 name="newPassword"
//                 value={formFields.newPassword}
//                 onChange={onChangeInput}
//                 disabled={isLoading}
//                 placeholder="Enter new password"
//                 className="w-full mt-1 h-[48px] px-4 border-2 border-gray-600 rounded-lg focus:border-black focus:outline-none text-sm"
//               />
//             <Button
//   onClick={() => setIsPasswordShow(!isPasswordShow)}
//   className="!absolute !text-black !top-1/2 !right-[8px] !-translate-y-1/2 !min-w-[40px] !h-[40px]"
// >
//   {isPasswordShow ? <FaRegEyeSlash /> : <FaRegEye />}
// </Button>
//             </div>

//             {/* Optional UX */}
//             <p className="text-xs text-gray-500 mt-1">
//               Use at least 6 characters
//             </p>
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="text-sm font-medium">Confirm Password</label>
//             <div className="relative">
//               <input
//                 type={isPasswordShow2 ? "text" : "password"}
//                 name="confirmPassword"
//                 value={formFields.confirmPassword}
//                 onChange={onChangeInput}
//                 disabled={isLoading}
//                 placeholder="Confirm password"
//                 className="w-full mt-1 h-[48px] px-4 border-2 border-gray-600 rounded-lg focus:border-black focus:outline-none text-sm"
//               />
//             <Button
//   onClick={() => setIsPasswordShow2(!isPasswordShow2)}
//   className="!absolute !text-black !top-1/2 !right-[8px] !-translate-y-1/2 !min-w-[40px] !h-[40px]"
// >
//   {isPasswordShow2 ? <FaRegEyeSlash /> : <FaRegEye />}
// </Button>
//             </div>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-900 transition"
//           >
//             {isLoading ? (
//               <CircularProgress size={22} color="inherit" />
//             ) : (
//               "Update Password"
//             )}
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default ChangePassword;
import React, { useContext, useState, useEffect } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import CircularProgress from "@mui/material/CircularProgress";
import { MyContext } from "../../App.jsx";
import { postData } from "../../utils/api.js";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showTempPassword, setShowTempPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const context = useContext(MyContext);
  const navigate = useNavigate();

  const [formFields, setFormFields] = useState({
    email: localStorage.getItem("userEmail"),
    tempPassword: "12345", // 🔥 prefilled temp password
    newPassword: "",
    confirmPassword: "",
  });

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formFields.newPassword || !formFields.confirmPassword) {
      context.openAlertBox("error", "Fill all fields");
      setIsLoading(false);
      return;
    }

    if (formFields.newPassword !== formFields.confirmPassword) {
      context.openAlertBox("error", "Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const res = await postData("/api/faculty/reset-password", {
        email: formFields.email,
        newPassword: formFields.newPassword,
        confirmPassword: formFields.confirmPassword,
      });

      if (res?.success) {
        localStorage.removeItem("isFirstLogin");
        localStorage.removeItem("userEmail");

        context.openAlertBox("success", "Password updated successfully");
        navigate("/");
      } else {
        context.openAlertBox("error", res?.message);
      }
    } catch (err) {
      context.openAlertBox("error", "Something went wrong");
    }

    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      {/* Modal */}
      <div className="w-full max-w-md bg-[#1e293b] text-white rounded-2xl shadow-2xl p-6">
        <h2 className="text-2xl font-bold text-center mb-2">Change Password</h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Update your temporary password
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* TEMP PASSWORD */}
          <div>
            <label className="text-sm">Temporary Password</label>
            <div className="relative">
              <input
                type={showTempPassword ? "text" : "password"}
                value={formFields.tempPassword}
                readOnly
                className="w-full h-[48px] mt-1 px-4 bg-gray-800 border border-gray-600 rounded-lg"
              />
              <button
                type="button"
                onClick={() => setShowTempPassword(!showTempPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-300"
              >
                {showTempPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          {/* NEW PASSWORD */}
          <div>
            <label className="text-sm">New Password</label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                value={formFields.newPassword}
                onChange={onChangeInput}
                placeholder="Enter new password"
                className="w-full h-[48px] mt-1 px-4 bg-gray-800 border border-gray-600 rounded-lg"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-300"
              >
                {showNewPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="text-sm">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formFields.confirmPassword}
              onChange={onChangeInput}
              placeholder="Confirm password"
              className="w-full h-[48px] mt-1 px-4 bg-gray-800 border border-gray-600 rounded-lg"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {isLoading ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
