import React, { createContext, useEffect, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  useLocation,
} from "react-router-dom";

import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import ForgotPassword from "./Pages/ForgotPassword/indx.jsx";
import VerifyAccount from "./Pages/VerifyAccount";
import ChangePassword from "./Pages/ChangePassword";
import "./App.css";
import toast, { Toaster } from "react-hot-toast";
import { fetchDataFromApi } from "./utils/api";
import Dashboard from "./Pages/Dashboard";
import ViewClasses from "./Pages/ViewClasses";
import ViewFaculties from "./Pages/ViewFaculties.jsx/index.jsx";
import ManageFacultyAssignments from "./Pages/ManageFacultyAssignment/index.jsx";
import AddFacultyPage from "./Pages/AddFacultyPage/index.jsx";
import ManageSubjects from "./Pages/ManageSubject/index.jsx";
import RegisterSuperAdmin from "./Pages/SuperAdmin/registerSuperAdmin.jsx";
import CreateHod from "./Pages/SuperAdmin/createHod.jsx";
import ManageHods from "./Pages/ManageHods/index.jsx";
import ViewLockedResults from "./Pages/ViewLockedResult/index.jsx";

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

      fetchDataFromApi(`/api/hod/hod-details`)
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
      path: "/sign-up",
      element: <SignUp />,
    },

    {
      path: "/forgot-password",
      element: <ForgotPassword />,
    },

    {
      path: "/verify-account",
      element: <VerifyAccount />,
    },

    {
      path: "/change-password",
      element: <ChangePassword />,
    },
    //  {
    //   path: "/update-subject/:id",
    //   element: (
    //     <ProtectedRoute>
    //       <ManageSubjects />
    //     </ProtectedRoute>
    //   ),
    // },
    // {
    //   path: "/delete-subject/:id",
    //   element: (
    //     <ProtectedRoute>
    //       <ManageSubjects />
    //     </ProtectedRoute>
    //   ),
    // },
    {
      path: "/superadmin/register",
      element: <RegisterSuperAdmin />,
    },
    {
      path: "/superhod/create-hod",
      element: (
        <ProtectedRoute>
          <section className="main">
            <CreateHod />
          </section>
        </ProtectedRoute>
      ),
    },
    // example protected page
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
      path: "/superhod/all-hods",
      element: (
        <ProtectedRoute>
          <section className="main">
            <ManageHods />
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
      path: "/all-faculties",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <ViewFaculties />
          </section>
        </ProtectedRoute>
      ),
    },
    {
      path: "/manage-faculty-assignments",
      exact: true,
      element: (
        <ProtectedRoute>
          <section className="main">
            <ManageFacultyAssignments />
          </section>
        </ProtectedRoute>
      ),
    },

    {
      path: "/hod/create-faculty",
      element: (
        <ProtectedRoute>
          <section className="main">
            <AddFacultyPage />
          </section>
        </ProtectedRoute>
      ),
    },
    // {
    //   path: "/create-subject",
    //   element: (
    //     <ProtectedRoute>
    //       <section className="main">
    //         <ManageSubjects />
    //       </section>
    //     </ProtectedRoute>
    //   ),
    // },
    {
      path: "/upload-subject-excel",
      element: (
        <ProtectedRoute>
          <section className="main">
            <ManageSubjects />
          </section>
        </ProtectedRoute>
      ),
    },
    {
      path: "/hod/locked-results",
      element: (
        <ProtectedRoute>
          <section className="main">
            <ViewLockedResults />
          </section>
        </ProtectedRoute>
      ),
    },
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
