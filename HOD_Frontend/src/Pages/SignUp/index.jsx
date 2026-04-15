import React, { useState, useContext } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CgLogIn } from "react-icons/cg";
import { FaRegUser, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";

import { postData } from "../../utils/api.js";
import { MyContext } from "../../App.jsx";

import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { firebaseApp } from "../../firebase";

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

const SignUp = () => {

  const context = useContext(MyContext);
  const navigate = useNavigate();

  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ FIXED STATE
  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue = Object.values(formFields).every(Boolean);

  // ✅ SIGNUP SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formFields.name) {
      context.openAlertBox("error", "Enter name");
      return;
    }

    if (!formFields.email) {
      context.openAlertBox("error", "Enter email");
      return;
    }

    if (!formFields.password) {
      context.openAlertBox("error", "Enter password");
      return;
    }

    try {
      setIsLoading(true);

      const res = await postData("/api/hod/register", formFields);

      if (!res?.error) {
        context.openAlertBox("success", res?.message);
        localStorage.setItem("userEmail", formFields.email);

        setFormFields({
          name: "",
          email: "",
          password: "",
        });

        navigate("/verify-account");
      } else {
        context.openAlertBox("error", res.message);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ GOOGLE AUTH
  const authWithGoogle = async () => {
    try {
      setLoadingGoogle(true);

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

      if (!res?.error) {
        context.openAlertBox("success", res?.message);

        localStorage.setItem("userEmail", fields.email);
        localStorage.setItem("accessToken", res?.data?.accesstoken);
        localStorage.setItem("refreshToken", res?.data?.refreshToken);

        context.setIsLogin(true);

        navigate("/");
      } else {
        context.openAlertBox("error", res.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <section className="min-h-screen w-full">

      {/* HEADER */}
      <header className="flex justify-between p-4">
        <Link to="/">
          <img src="/mainBanner.png" className="w-[300px]" />
        </Link>

        <div className="flex">
          <NavLink to="/login">
            <Button>
              <CgLogIn /> Login
            </Button>
          </NavLink>

          <NavLink to="/sign-up">
            <Button>
              <FaRegUser /> Sign Up
            </Button>
          </NavLink>
        </div>
      </header>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="max-w-[600px] m-auto p-6">

        <Button
          disabled={loadingGoogle}
          onClick={authWithGoogle}
          className="w-full"
        >
          {loadingGoogle ? (
            <CircularProgress size={24} />
          ) : (
            <>
              <FcGoogle size={24} /> Login with Google
            </>
          )}
        </Button>

        <input
          name="name"
          value={formFields.name}
          onChange={onChangeInput}
          placeholder="Full Name"
          className="w-full border p-3 mt-4"
        />

        <input
          name="email"
          value={formFields.email}
          onChange={onChangeInput}
          placeholder="Email"
          className="w-full border p-3 mt-4"
        />

        <div className="relative">
          <input
            type={isPasswordShow ? "text" : "password"}
            name="password"
            value={formFields.password}
            onChange={onChangeInput}
            placeholder="Password"
            className="w-full border p-3 mt-4"
          />

          <Button
            type="button"
            onClick={() => setIsPasswordShow(!isPasswordShow)}
            className="absolute right-2 top-4"
          >
            {isPasswordShow ? <FaRegEyeSlash /> : <FaRegEye />}
          </Button>
        </div>

        <button
          disabled={!validValue || isLoading}
          className="w-full mt-6 bg-blue-500 text-white p-3"
        >
          {isLoading ? <CircularProgress size={24} /> : "Sign Up"}
        </button>

      </form>
    </section>
  );
};

export default SignUp;
