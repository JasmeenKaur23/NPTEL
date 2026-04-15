// import { Router } from "express";
// import {
//     FacultyAvatarController,
//   facultyDetailsController,
//   forgotPasswordController,
//   loginFacultyController,
//   logoutController,
//   refreshToken,
//   removeImageFromCloudinary,
//   resetPassword,
//   updateFacultyDetails,
//   uploadStudentsController,
//   verifyEmailController,
//   verifyForgotPasswordOtp,
//   viewClassesController,
//   viewStudentsController,
// } from "../controllers/facultyController.js";
// import auth from "../middlewares/auth.js";

// import upload from "../middlewares/multer.js";
// import authorizeRole from "../middlewares/authorizeRole.js";
// const FacultyRouter = Router();

// FacultyRouter.post("/verifyEmail", verifyEmailController);

// FacultyRouter.post("/login",loginFacultyController);
// FacultyRouter.get("/logout", auth, logoutController);
// FacultyRouter.put(
//   "/user-avatar",
//   auth,
//   upload.array("avatar"),authorizeRole("FACULTY"),
//   FacultyAvatarController,
// ); //used auth so tat only logged user can do this
// FacultyRouter.delete("/deleteImage", auth,authorizeRole("FACULTY"), removeImageFromCloudinary);
// FacultyRouter.put("/update-profile", auth,authorizeRole("FACULTY"), updateFacultyDetails);
// FacultyRouter.post("/forgot-password",forgotPasswordController);
// FacultyRouter.post("/verify-forgot-password-otp",verifyForgotPasswordOtp);
// FacultyRouter.post("/reset-password",resetPassword);
// FacultyRouter.post("/refresh-token", refreshToken);
// FacultyRouter.get("/faculty-details", auth, facultyDetailsController);
// FacultyRouter.get("/view-classes", auth,authorizeRole("FACULTY"), viewClassesController);
// FacultyRouter.post(
//   "/upload-students",
//   auth,        // if you already have
//   upload.single("file"), // field name from frontend
//   uploadStudentsController
// );
// FacultyRouter.get(
//   "/view-students",
//   auth,
//   viewStudentsController
// );

// export default FacultyRouter;
import { Router } from "express";

import {
  FacultyAvatarController,
  facultyDetailsController,
  forgotPasswordController,
  lockEntireClass,
  loginFacultyController,
  lockStudentMarks,
  logoutController,
  refreshToken,
  removeImageFromCloudinary,
  resetPassword,
  updateFacultyDetails,
  updateStudentStatus,
  uploadStudentMarksController,
  uploadStudentsController,
  verifyForgotPasswordOtp,
  viewClassesController,
  viewStudentsController,
  lockClassResult,
  deleteStudentsByClass,
  exportPreviousResults,
  getAvailableSessions,
  viewPreviousResults,
  exportFailedStudents,
} from "../controllers/facultyController.js";

import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";
import authorizeRole from "../middlewares/authorizeRole.js";

const FacultyRouter = Router();

/* =========================
   AUTH ROUTES
========================= */

FacultyRouter.post("/login", loginFacultyController);
FacultyRouter.post(
  "/forgot-password",

  forgotPasswordController,
);
FacultyRouter.post(
  "/verify-forgot-password-otp",

  verifyForgotPasswordOtp,
);
FacultyRouter.post("/reset-password", resetPassword);
FacultyRouter.post("/refresh-token", refreshToken);

/* =========================
   USER ROUTES
========================= */

FacultyRouter.get(
  "/faculty-details",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  facultyDetailsController,
);

FacultyRouter.get(
  "/logout",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  logoutController,
);

FacultyRouter.put(
  "/update-profile",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["UPDATE_PROFILE"],
  }),
  updateFacultyDetails,
);

/* =========================
   AVATAR MANAGEMENT
========================= */

FacultyRouter.put(
  "/user-avatar",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["UPDATE_PROFILE"],
  }),
  upload.single("avatar"),
  FacultyAvatarController,
);

FacultyRouter.delete(
  "/deleteImage",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["UPDATE_PROFILE"],
  }),
  removeImageFromCloudinary,
);

/* =========================
   CLASS MANAGEMENT
========================= */

FacultyRouter.get(
  "/view-classes",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["VIEW_ASSIGNED_CLASSES"],
  }),
  viewClassesController,
);

/* =========================
   STUDENT MANAGEMENT
========================= */

FacultyRouter.post(
  "/upload-students",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["UPLOAD_STUDENTS"],
  }),
  upload.single("file"),
  uploadStudentsController,
);

FacultyRouter.get(
  "/view-students",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
    requiredPermissions: ["VIEW_STUDENTS"],
  }),
  viewStudentsController,
);

FacultyRouter.post(
  "/uploadStudentsMarks",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  uploadStudentMarksController,
);

FacultyRouter.post(
  "/updateStatus/:rollNo",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  updateStudentStatus,
);
FacultyRouter.post(
  "/lockStudentMarks/:rollNo",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  lockStudentMarks,
);
FacultyRouter.post(
  "/api/faculty/lockClass/:classId",
  auth,
  authorizeRole({
    allowedDesignations: ["FACULTY"],
  }),
  lockEntireClass,
);
FacultyRouter.post(
  "/lock-class-result",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  lockClassResult,
);
FacultyRouter.get(
  "/previous-results",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  viewPreviousResults,
);
FacultyRouter.get(
  "/previous-sessions",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  getAvailableSessions,
);
FacultyRouter.get(
  "/export-previous-results",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  exportPreviousResults,
);
// router.get("/previous-results", auth, viewPreviousResults);
// router.get("/previous-sessions", auth, getAvailableSessions);
// router.get("/export-previous-results", auth, exportPreviousResults);
FacultyRouter.delete(
  "/delete-students/:classId",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  deleteStudentsByClass,
);
FacultyRouter.get(
  "/failed-students",
  auth,
  authorizeRole({ allowedDesignations: ["FACULTY"] }),
  exportFailedStudents,
);
export default FacultyRouter;
