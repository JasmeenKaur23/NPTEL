import React, { useContext, useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../../App";
import { postData } from "../../utils/api";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const [formFields, setFormFields] = useState({
    email: localStorage.getItem("userEmail") || "",
    newPassword: "",
    confirmPassword: "",
  });

  const context = useContext(MyContext);
  const navigate = useNavigate();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue =
    formFields.newPassword !== "" && formFields.confirmPassword !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.newPassword !== formFields.confirmPassword) {
      context.openAlertBox(
        "error",
        "Password and Confirm Password do not match"
      );
      setIsLoading(false);
      return;
    }

    try {
      const res = await postData(`/api/user/reset-password`, formFields);

      if (res?.error === false) {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("actionType");

        context.openAlertBox("success", "Password reset successfully");
        navigate("/login");
      } else {
        context.openAlertBox("error", res?.message);
      }
    } catch (err) {
      context.openAlertBox("error", "Something went wrong");
    }

    setIsLoading(false);
  };

  return (
    <section className="py-10 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg w-[95%] sm:w-[420px] p-8">

        <h2 className="text-center text-2xl font-semibold mb-6">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* New Password */}
          <div className="relative">
            <TextField
              fullWidth
              label="New Password"
              name="newPassword"
              type={showPass1 ? "text" : "password"}
              value={formFields.newPassword}
              onChange={onChangeInput}
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={() => setShowPass1(!showPass1)}
              className="absolute right-3 top-3 text-gray-600"
            >
              {showPass1 ? <FaRegEyeSlash size={20} /> : <FaRegEye size={20} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type={showPass2 ? "text" : "password"}
              value={formFields.confirmPassword}
              onChange={onChangeInput}
              disabled={isLoading}
            />

            <button
              type="button"
              onClick={() => setShowPass2(!showPass2)}
              className="absolute right-3 top-3 text-gray-600"
            >
              {showPass2 ? <FaRegEyeSlash size={20} /> : <FaRegEye size={20} />}
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!validValue || isLoading}
            className="!bg-blue-600 !text-white w-full h-[45px]"
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Change Password"
            )}
          </Button>

        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;