// import React, { useContext, useState } from "react";
// import Button from "@mui/material/Button";
// import CircularProgress from "@mui/material/CircularProgress";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { CgLogIn } from "react-icons/cg";
// import { FaRegUser } from "react-icons/fa6";
// import { FcGoogle } from "react-icons/fc";
// import { BsFacebook } from "react-icons/bs";
// import { postData } from "../../utils/api";
// import Checkbox from "@mui/material/Checkbox";
// import { MyContext } from "../../App.jsx";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import { FaRegEye } from "react-icons/fa6";
// import { FaRegEyeSlash } from "react-icons/fa6";
// import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// import { firebaseApp } from "../../firebase";

// const auth = getAuth(firebaseApp);
// const googleProvider = new GoogleAuthProvider();

// const Login = () => {
//   const [loadingGoogle, setLoadingGoogle] = useState(false);
//   const [loadingfb, setLoadingfb] = useState(false);
//   const [formFields, setFormFields] = useState({
//     email: "",
//     password: "",
//   });

//   const context = useContext(MyContext);
//   const history = useNavigate();
//   const ValideValue = Object.values(formFields).every((el) => el);
//   const forgotPassword = () => {
//     if (!formFields.email) {
//       context.openAlertBox("error", "Please enter email");
//       return;
//     }
//     localStorage.setItem("userEmail", formFields.email);
//     localStorage.setItem("actionType", "forgot-password");
//     postData("/api/hod/forgot-password", { email: formFields.email }).then(
//       (res) => {
//         if (res?.success) {
//           context.openAlertBox("success", res.message);
//           history("/verify-account");
//         } else {
//           context.openAlertBox("error", res?.message || "Something went wrong");
//         }
//       },
//     );
//   };

//   const onChangeInput = (e) => {
//     const { name, value } = e.target;
//     setFormFields(() => {
//       return {
//         ...formFields,
//         [name]: value,
//       };
//     });
//   };

//   const [isLoading, setIsLoading] = useState(false);
//   const [isPasswordShow, setIsPasswordShow] = useState(false);

//   function handleClickGoogle() {
//     setLoadingGoogle(true);

//     // Simulate Google login delay (2 seconds)
//     setTimeout(() => {
//       setLoadingGoogle(false);
//     }, 2000);
//   }
//   function handleClickfb() {
//     setLoadingfb(true);

//     // Simulate Google login delay (2 seconds)
//     setTimeout(() => {
//       setLoadingfb(false);
//     }, 2000);
//   }
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     if (formFields.email === "") {
//       context.openAlertBox("error", "please enter email id");
//       setIsLoading(false);
//       return;
//     }

//     if (formFields.password === "") {
//       context.openAlertBox("error", "please enter password");
//       setIsLoading(false);
//       return;
//     }

//     postData("/api/faculty/login", formFields, { withCredentials: true }).then(
//       (res) => {
//         if (res?.success === true && res?.data?.accesstoken) {
//           context.openAlertBox("success", res?.message);

//           localStorage.setItem("accessToken", res.data.accesstoken);
//           localStorage.setItem("refreshToken", res.data.refreshToken);

//           context.setIsLogin(true);
//           history("/");
//         } else {
//           context.openAlertBox("error", res?.message || "Login failed");
//         }

//         setIsLoading(false);
//       },
//     );
//   };
//   const authWithGoogle = () => {
//     signInWithPopup(auth, googleProvider)
//       .then((result) => {
//         // This gives you a Google Access Token. You can use it to access the Google API.
//         const credential = GoogleAuthProvider.credentialFromResult(result);
//         const token = credential.accessToken;
//         // The signed-in user info.
//         const user = result.user;

//         const fields = {
//           name: user.providerData[0].displayName,
//           email: user.providerData[0].email,
//           password: null,
//           avatar: user.providerData[0].photoURL,
//           mobile: user.providerData[0].phoneNumber,
//           role: "ADMIN",
//           //  signUpWithGoogle:true
//         };

//         postData("/api/faculty/authWithGoogle", fields).then((res) => {
//           console.log(res);

//           if (res?.error !== true) {
//             setIsLoading(false);
//             context.openAlertBox("success", res?.message);
//             localStorage.setItem("userEmail", fields.email);
//             localStorage.setItem("signUpWithGoogle", user.signUpWithGoogle);

//             localStorage.setItem("accessToken", res?.data?.accesstoken);
//             localStorage.setItem("refreshToken", res?.data?.refreshToken);
//             context.setIsLogin(true);
//             history("/");
//           } else {
//             context.openAlertBox("error", res.message);
//             setIsLoading(false);
//           }
//           setIsLoading(false);
//           setFormFields({
//             name: "",
//             email: "",
//             password: "",
//           });
//         });
//         console.log(user);
//         // IdP data available using getAdditionalUserInfo(result)
//         // ...
//       })
//       .catch((error) => {
//         // Handle Errors here.
//         const errorCode = error.code;
//         const errorMessage = error.message;
//         // The email of the user's account used.
//         const email = error.customData.email;
//         // The AuthCredential type that was used.
//         const credential = GoogleAuthProvider.credentialFromError(error);
//         // ...
//       });
//   };
//   return (
//     <section className="min-h-screen w-full flex items-center justify-center relative px-4">
//       <header className="w-full z-50 fixed top-0 left-0 bg-white shadow-md px-6 py-3 flex items-center justify-end">
//         <div className="hidden sm:flex items-center gap-3">
//           <NavLink to="/login">
//             <Button
//               variant="outlined"
//               className="!rounded-full !px-5 !bg-gray-700 !text-white hover:!bg-gray-200 !border-2 hover:!text-black hover:!underline !border-gray-600 flex gap-2"
//             >
//               <FaRegUser className="text-[15px]" />
//               LOGIN
//             </Button>
//           </NavLink>
//         </div>
//       </header>

//       <img
//         src="/maxresdefault.jpg"
//         className="w-full h-full object-cover opacity-60 fixed top-0 left-0"
//         alt="pattern"
//       />
//       <div
//         className="loginBox md:w-[600px] w-[95%] h-auto pb-8 relative z-50 mx-auto pt-20 lg:pt-4 
// bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl border border-white/80"
//       >
//         {" "}
//         <h1 className="text-center font-[800] mt-4 text-[18px] sm:text-[37px]">
//           Welcome back! <br />
//           <span className="!text-primary"> Sign In with your Credentials</span>
//         </h1>
//         <div className="w-full flex items-center justify-center gap-3">
//           <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
//           <span className="text-[10px] lg:text-[14px] font-[500]">
//             Sign In with your Email
//           </span>
//           <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
//         </div>
//         <br />
//         <form onSubmit={handleSubmit} className="w-full mt-3 px-8">
//           {/* Email Field */}
//           <div className="mb-4 form-group w-full">
//             <h4 className="text-[14px] font-[500] mb-2">Email</h4>
//             <input
//               id="email"
//               type="email"
//               disabled={isLoading === true ? true : false}
//               value={formFields.email}
//               name="email"
//               onChange={onChangeInput}
//               placeholder="name@company.com"
//               className="w-full h-[50px] text-[19px] px-4 py-2 focus:outline-none focus:border-gray-900 focus:border-[3px]  border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500  "
//             />
//           </div>

//           {/* Password Field */}
//           <div className="mb-4">
//             <h4 className="text-[14px] font-[500] mb-2">Password</h4>
//             <div className="relative w-full">
//               <input
//                 id="password"
//                 type={isPasswordShow ? "text" : "password"}
//                 name="password"
//                 disabled={isLoading === true ? true : false}
//                 value={formFields.password}
//                 onChange={onChangeInput}
//                 placeholder="Enter Password Here"
//                 className="w-full h-[50px] px-4 py-2 text-[19px] focus:outline-none focus:border-gray-900 focus:border-[3px] border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500"
//               />
//               <Button
//                 onClick={() => setIsPasswordShow(!isPasswordShow)}
//                 className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
//               >
//                 {isPasswordShow ? (
//                   <FaRegEyeSlash className="text-[22px]" />
//                 ) : (
//                   <FaRegEye className="text-[22px]" />
//                 )}
//               </Button>
//             </div>
//           </div>

//           {/* Remember + Forgot */}
//           <div className="flex form-group w-full justify-between items-center text-sm mb-6">
//             <a
//               onClick={forgotPassword}
//               className="!text-primary cursor-pointer hover:!text-gray-700  !text-[15px] font-[600] hover:underline"
//             >
//               Forgot password?
//             </a>
//           </div>

//           {/* Login Button */}
//           <button
//             type="submit"
//             disabled={!ValideValue}
//             className="w-full bg-slate-800 text-white font-medium py-2 rounded-lg transition-colors"
//           >
//             {isLoading === true ? (
//               <CircularProgress color="inherit" />
//             ) : (
//               "Sign In"
//             )}
//           </button>

//           <br />
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Login;



import React, { useContext, useState } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CgLogIn } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { BsFacebook } from "react-icons/bs";
import { postData } from "../../utils/api";
import Checkbox from "@mui/material/Checkbox";
import { MyContext } from "../../App.jsx";
import FormControlLabel from "@mui/material/FormControlLabel";
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { firebaseApp } from "../../firebase";

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingfb, setLoadingfb] = useState(false);
  const [formFields, setFormFields] = useState({
    email: "",
    password: "",
  });

  const context = useContext(MyContext);
  const history = useNavigate();
  const ValideValue = Object.values(formFields).every((el) => el);
  const forgotPassword = () => {
    if (!formFields.email) {
      context.openAlertBox("error", "Please enter email");
      return;
    }
    localStorage.setItem("userEmail", formFields.email);
    localStorage.setItem("actionType", "forgot-password");
    postData("/api/hod/forgot-password", { email: formFields.email }).then(
      (res) => {
        if (res?.success) {
          context.openAlertBox("success", res.message);
          history("/verify-account");
        } else {
          context.openAlertBox("error", res?.message || "Something went wrong");
        }
      },
    );
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);

  function handleClickGoogle() {
    setLoadingGoogle(true);

    // Simulate Google login delay (2 seconds)
    setTimeout(() => {
      setLoadingGoogle(false);
    }, 2000);
  }
  function handleClickfb() {
    setLoadingfb(true);

    // Simulate Google login delay (2 seconds)
    setTimeout(() => {
      setLoadingfb(false);
    }, 2000);
  }
 const handleSubmit = (e) => {
  e.preventDefault();
  setIsLoading(true);

  if (!formFields.email) {
    context.openAlertBox("error", "please enter email id");
    setIsLoading(false);
    return;
  }

  if (!formFields.password) {
    context.openAlertBox("error", "please enter password");
    setIsLoading(false);
    return;
  }

  postData("/api/faculty/login", formFields, { withCredentials: true })
    .then((res) => {
      if (res?.success) {
        console.log(res);

        // ✅ ALWAYS STORE TOKENS (for both cases)
        if (res?.data?.accesstoken) {
          localStorage.setItem("accessToken", res.data.accesstoken);
          localStorage.setItem("refreshToken", res.data.refreshToken);
        }

        // ✅ FIRST LOGIN FLOW
        if (res?.firstLogin) {
          localStorage.setItem("userEmail", formFields.email);

          // 🔥 IMPORTANT (for route protection)
          localStorage.setItem("isFirstLogin", "true");

          // 🔥 IMPORTANT (user is logged in)
          context.setIsLogin(true);

          context.openAlertBox("warning", res?.message);

          setIsLoading(false);
          history("/change-password");
          return;
        }

        // ✅ NORMAL LOGIN
        localStorage.removeItem("isFirstLogin"); // clean old flag

        context.setIsLogin(true);
        context.openAlertBox("success", res?.message);

        setIsLoading(false);
        history("/");
      } else {
        context.openAlertBox("error", res?.message || "Login failed");
        setIsLoading(false);
      }
    })
    .catch((err) => {
      console.error(err);
      context.openAlertBox("error", "Something went wrong");
      setIsLoading(false);
    });
};
  const authWithGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;

        const fields = {
          name: user.providerData[0].displayName,
          email: user.providerData[0].email,
          password: null,
          avatar: user.providerData[0].photoURL,
          mobile: user.providerData[0].phoneNumber,
          role: "ADMIN",
          //  signUpWithGoogle:true
        };

        postData("/api/faculty/authWithGoogle", fields).then((res) => {
          console.log(res);

          if (res?.error !== true) {
            setIsLoading(false);
            context.openAlertBox("success", res?.message);
            localStorage.setItem("userEmail", fields.email);
            localStorage.setItem("signUpWithGoogle", user.signUpWithGoogle);

            localStorage.setItem("accessToken", res?.data?.accesstoken);
            localStorage.setItem("refreshToken", res?.data?.refreshToken);
            context.setIsLogin(true);
            history("/");
          } else {
            context.openAlertBox("error", res.message);
            setIsLoading(false);
          }
          setIsLoading(false);
          setFormFields({
            name: "",
            email: "",
            password: "",
          });
        });
        console.log(user);
        // IdP data available using getAdditionalUserInfo(result)
        // ...
      })
      .catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
  };
  return (
    <section className="min-h-screen w-full flex items-center justify-center relative px-4">
      <header className="w-full z-50 fixed top-0 left-0 bg-white shadow-md px-6 py-3 flex items-center justify-end">
        <div className="hidden sm:flex items-center gap-3">
          <NavLink to="/login">
            <Button
              variant="outlined"
              className="!rounded-full !px-5 !bg-gray-700 !text-white hover:!bg-gray-200 !border-2 hover:!text-black hover:!underline !border-gray-600 flex gap-2"
            >
              <FaRegUser className="text-[15px]" />
              LOGIN
            </Button>
          </NavLink>
        </div>
      </header>

      <img
        src="/maxresdefault.jpg"
        className="w-full h-full object-cover opacity-60 fixed top-0 left-0"
        alt="pattern"
      />
      <div
        className="loginBox md:w-[600px] w-[95%] h-auto pb-8 relative z-50 mx-auto pt-20 lg:pt-4 
bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl border border-white/80"
      >
        {" "}
        <h1 className="text-center font-[800] mt-4 text-[18px] sm:text-[37px]">
          Welcome back! <br />
          <span className="!text-primary"> Sign In with your Credentials</span>
        </h1>
        <div className="w-full flex items-center justify-center gap-3">
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
          <span className="text-[10px] lg:text-[14px] font-[500]">
            Sign In with your Email
          </span>
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
        </div>
        <br />
        <form onSubmit={handleSubmit} className="w-full mt-3 px-8">
          {/* Email Field */}
          <div className="mb-4 form-group w-full">
            <h4 className="text-[14px] font-[500] mb-2">Email</h4>
            <input
              id="email"
              type="email"
              disabled={isLoading === true ? true : false}
              value={formFields.email}
              name="email"
              onChange={onChangeInput}
              placeholder="name@company.com"
              className="w-full h-[50px] text-[19px] px-4 py-2 focus:outline-none focus:border-gray-900 focus:border-[3px]  border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500  "
            />
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <h4 className="text-[14px] font-[500] mb-2">Password</h4>
            <div className="relative w-full">
              <input
                id="password"
                type={isPasswordShow ? "text" : "password"}
                name="password"
                disabled={isLoading === true ? true : false}
                value={formFields.password}
                onChange={onChangeInput}
                placeholder="Enter Password Here"
                className="w-full h-[50px] px-4 py-2 text-[19px] focus:outline-none focus:border-gray-900 focus:border-[3px] border-2 border-gray-700 rounded-lg text-sm placeholder-gray-500"
              />
              <Button
                onClick={() => setIsPasswordShow(!isPasswordShow)}
                className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]"
              >
                {isPasswordShow ? (
                  <FaRegEyeSlash className="text-[22px]" />
                ) : (
                  <FaRegEye className="text-[22px]" />
                )}
              </Button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex form-group w-full justify-between items-center text-sm mb-6">
            <a
              onClick={forgotPassword}
              className="!text-primary cursor-pointer hover:!text-gray-700  !text-[15px] font-[600] hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={!ValideValue}
            className="w-full bg-slate-800 text-white font-medium py-2 rounded-lg transition-colors"
          >
            {isLoading === true ? (
              <CircularProgress color="inherit" />
            ) : (
              "Sign In"
            )}
          </button>

          <br />
        </form>
      </div>
    </section>
  );
};

export default Login;
