import React, { createContext, useEffect, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  useLocation,
} from "react-router-dom";

import Login from "./Pages/Login";
import ForgotPassword from "./Pages/ForgotPassword/index.jsx";
import ChangePassword from "./Pages/ChangePassword/index.jsx";
import "./App.css";
import toast, { Toaster } from "react-hot-toast";
import { fetchDataFromApi } from "./utils/api.js";
import Dashboard from "./Pages/Dashboard/index.jsx";
import ViewClasses from "./Pages/ViewClasses/index.jsx";
import UploadStudents from "./Pages/uploadStudents/index.jsx";
import ViewStudents from "./Pages/ViewStudents/index.jsx";
import UploadMarks from "./Pages/uploadMarks/index.jsx";
import UpdateStudentStatus from "./Pages/updateStudentStatus/index.jsx";
import MarksConversion from "./Pages/MarksConversion/index.jsx";
import VerifyAccount from "./Pages/VerifyAccount/index.jsx";
import PrevResults from "./Pages/PrevResults/index.jsx";
import ViewLockedResults from "./Pages/PrevResults/index.jsx";


const MyContext = createContext();

const ProtectedRoute = ({ children }) => {
  const { isLogin } = React.useContext(MyContext);
  const location = useLocation();
  return isLogin ? (
    children
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

const App = () => {
  const [userData, setUserData] = useState(null);
  const [isLogin, setIsLogin] = useState(false);

  const openAlertBox = (type, msg) => {
    if (type === "success") toast.success(msg);
    if (type === "error") toast.error(msg);
  };

  // ✅ Logout (same logic)
  const handleLogout = (
    message = "Session expired or invalid. Please login again.",
  ) => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    openAlertBox("error", message);

    setIsLogin(false);

    window.location.href = "/login";
  };

  // ✅ SESSION CHECK (EXTRACTED FROM YOUR CODE)
  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      setIsLogin(true);

      fetchDataFromApi(`/api/faculty/faculty-details`)
        .then((res) => {
          if (!res) {
            handleLogout("Unable to fetch user details, please login again.");
            return;
          }

          if (
            res.error === true ||
            (res.response?.data?.error === true &&
              (res.message?.includes("Invalid") ||
                res.message?.includes("expired") ||
                res.response?.data?.message?.includes("not login") ||
                res.response?.data?.message?.includes("Unauthorized")))
          ) {
            handleLogout(
              res.message ||
                res.response?.data?.message ||
                "Your session is closed, Please login again.",
            );
            return;
          }

          if (res.success === true || res.data) {
            setUserData(res.data || res);
          } else {
            handleLogout("Invalid session. Please login again.");
          }
        })
        .catch(() => {
          handleLogout("Session expired or invalid. Please login again.");
        });
    } else {
      setIsLogin(false);
    }
  }, []);

  // ✅ ONLY AUTH ROUTES (extracted)
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },

    

   

    

    {
      path: "/verify-account",
      element: <VerifyAccount />,
    },

   
    {
      path: "/change-password",
      element: <ChangePassword />,
    },
{
      path: "/",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <Dashboard />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/view-classes",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <ViewClasses />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/view-students",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <ViewStudents />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/upload-students",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <UploadStudents />
          </section>
        </ProtectedRoute>
      ),
    },
{
  path: "/uploadStudentsMarks",
  element: (
    <ProtectedRoute>
      <section className="main">
        <UploadMarks />
      </section>
    </ProtectedRoute>
  ),
},
{
      path: "/updateStatus/:rollNo",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <UpdateStudentStatus />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/markspage",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <MarksConversion />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/view-locked-results",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <ViewLockedResults />
          </section>
        </ProtectedRoute>
      ),
    },
{
      path: "/forgot-password",
      exact: true,
      element: (
       
            <ForgotPassword />
        
      ),
    },

    // example protected page
   
  ]);

  const values = {
    isLogin,
    setIsLogin,
    userData,
    setUserData,
    openAlertBox,
  };

  return (
    <MyContext.Provider value={values}>
      <RouterProvider router={router} />
      <Toaster />
    </MyContext.Provider>
  );
};

export default App;
export { MyContext };
