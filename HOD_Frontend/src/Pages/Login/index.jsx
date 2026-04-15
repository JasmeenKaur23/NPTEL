import React, { useContext, useState } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CgLogIn } from "react-icons/cg";
import { FaRegUser, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { postData } from "../../utils/api";
import { MyContext } from "../../App.jsx";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { firebaseApp } from "../../firebase";

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [formFields, setFormFields] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);

  const context = useContext(MyContext);
  const navigate = useNavigate();
  const isFormValid = Object.values(formFields).every(Boolean);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const forgotPassword = () => {
    if (!formFields.email) {
      context.openAlertBox("error", "Please enter email");
      return;
    }
    localStorage.setItem("userEmail", formFields.email);
    localStorage.setItem("actionType", "forgot-password");
    postData("/api/hod/forgot-password", { email: formFields.email }).then((res) => {
      if (res?.success) {
        context.openAlertBox("success", res.message);
        navigate("/verify-account");
      } else {
        context.openAlertBox("error", res?.message || "Something went wrong");
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) {
      context.openAlertBox("error", "Please fill all fields");
      return;
    }
    setIsLoading(true);

    try {
      const res = await postData("/api/hod/login", formFields, { withCredentials: true });

      if (res?.success && res?.data?.accesstoken) {
        context.openAlertBox("success", res.message);

        // unwrap inner data
        const { accesstoken, refreshToken, designation, name } = res.data;

        localStorage.setItem("accessToken", accesstoken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("role", designation);
        localStorage.setItem("userName", name);

        // store the whole user object in context
        context.setUserData({ designation, name, accesstoken, refreshToken });
        context.setIsLogin(true);

        navigate("/"); // Dashboard
      } else {
        context.openAlertBox("error", res?.message || "Login failed");
      }
    } catch (err) {
      console.log(err);
      context.openAlertBox("error", "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const authWithGoogle = async () => {
    setLoadingGoogle(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const fields = {
        name: user.displayName,
        email: user.email,
        password: null,
        avatar: user.photoURL,
        mobile: user.phoneNumber,
        role: "ADMIN",
      };

      const res = await postData("/api/hod/authWithGoogle", fields);

      if (res?.success && res?.data) {
        const { accesstoken, refreshToken, designation, name } = res.data;

        localStorage.setItem("accessToken", accesstoken);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("role", designation);
        localStorage.setItem("userName", name);

        context.setUserData({ designation, name, accesstoken, refreshToken });
        context.setIsLogin(true);
        context.openAlertBox("success", res.message);
        navigate("/");
      } else {
        context.openAlertBox("error", res?.message || "Google login failed");
      }
    } catch (err) {
      console.log(err);
      context.openAlertBox("error", "Google login failed");
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
   <section className="min-h-screen w-full flex items-center justify-center relative px-4">
    <header className="w-full z-50 fixed top-0 left-0 bg-white shadow-md px-6 py-3 flex items-center justify-end">
  <div className="hidden sm:flex items-center gap-3">
<NavLink to="/login">
  <Button
    variant="outlined"
    className="!rounded-full !px-5 !border-2 !border-black !text-black flex gap-2"
  >
    <CgLogIn className="text-[18px]" />
    Login
  </Button>
</NavLink>
    <NavLink to="/superadmin/register">
      <Button variant="outlined" className="!rounded-full !px-5 !bg-gray-700 !text-white hover:!bg-gray-200 !border-2 hover:!text-black hover:!underline !border-gray-600 flex gap-2">
        <FaRegUser className="text-[15px]" />
        Sign Up
      </Button>
    </NavLink>

  </div>
</header>

    <img
  src="/maxresdefault.jpg"
  className="w-full h-full object-cover opacity-60 fixed top-0 left-0"
  alt="pattern"
/>
     <div className="loginBox md:w-[600px] w-[95%] h-auto pb-8 relative z-50 mx-auto pt-20 lg:pt-4 
bg-white/20 backdrop-blur-xl rounded-xl shadow-2xl border border-white/80">      <h1 className="text-center font-[800] mt-4 text-[18px] sm:text-[37px]">
          Welcome back! <br /><span className="!text-primary"> Sign In with your Credentials</span>
        </h1>

       

        <div className="w-full flex items-center justify-center gap-3 my-4">
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
          <span className="text-[10px] lg:text-[14px] font-[500]"> Sign In with your Email</span>
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.3)]"></span>
        </div>

        <form onSubmit={handleSubmit} className="w-full mt-3 px-8">
          <div className="mb-4 form-group w-full">
            <h4 className="text-[14px] font-[500] mb-2">Email</h4>
            <input type="email" name="email" value={formFields.email} onChange={onChangeInput} placeholder="name@company.com" className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900" disabled={isLoading} />
          </div>

          <div className="mb-4">
            <h4 className="text-[14px] font-[500] mb-2">Password</h4>
            <div className="relative w-full">
              <input type={isPasswordShow ? "text" : "password"} name="password" value={formFields.password} onChange={onChangeInput} placeholder="Enter Password Here" className="w-full h-[50px] px-4 py-2 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-gray-900" disabled={isLoading} />
              <Button onClick={() => setIsPasswordShow(!isPasswordShow)} className="!absolute !text-gray-600 top-[5.5px] right-[10px] z-50 !rounded-full !w-[40px] !h-[40px] !min-w-[40px]">
                {isPasswordShow ? <FaRegEyeSlash className="text-[22px]" /> : <FaRegEye className="text-[22px]" />}
              </Button>
            </div>
          </div>

          <div className="flex form-group w-full justify-between items-center text-sm mb-6">
            <a onClick={forgotPassword} className="!text-primary cursor-pointer hover:!text-gray-700 !text-[15px] font-[600] hover:underline">Forgot password?</a>
          </div>

          <div className="flex items-center mb-4 justify-between">
            <span className="text-[14px]">Not have an Account? </span>
            <Link to="/superadmin/register" className="!text-primary cursor-pointer hover:!text-gray-700 !text-[15px] font-[600] hover:underline">Sign Up</Link>
          </div>

          <button type="submit" disabled={!isFormValid} className="w-full bg-slate-800 text-white font-medium py-2 rounded-lg transition-colors">
            {isLoading ? <CircularProgress color="inherit" /> : "Sign In"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Login;