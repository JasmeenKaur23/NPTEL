import { Router } from "express";

import {
  assignSubject,
  assignSubjectToFaculty,
  authWithGoogle,
  bulkCreateSubjectsController,
  createSubjectController,
  deleteFacultyController,
  deleteSubjectController,
  exportPreviousResults,
  
  deleteSelectedUploadedSubjectsController,
  deleteAllUploadedSubjectsController,
  uploadPreviewSubjectsController,

  forgotPasswordController,
  getAllAssignedClasses,
  getAllFaculties,
  getAvailableSessions,
  getFacultyAssignedClasses,
  getLockedClassResults,
  getSubjectsBySemester,
  getSubjectsWithAssignment,
  getUploadedSubjectsController,
  givePermissionToFaculty,
  hodAvatarController,
  hodDetails,
  loginHodController,
  logoutController,
  refreshToken,
  registerFacultyController,
  
  removeAssignment,
  removeImageFromCloudinary,
  resetPassword,
  updateFacultyController,
  updateHodDetails,
  updateSubjectController,
  uploadSubjectExcelController,
  verifyForgotPasswordOtp,
  viewPreviousResults,
  deleteUploadedSubject,

} from "../controllers/hodController.js";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";
import authorizeRole from "../middlewares/authorizeRole.js";

const HodRouter = Router();

HodRouter.post("/login", loginHodController);
HodRouter.post("/authWithGoogle", authWithGoogle);
HodRouter.get("/logout", auth, logoutController);
HodRouter.put(
  "/user-avatar",
  auth,
  upload.array("avatar"),
  hodAvatarController,
); //used auth so tat only logged user can do this
HodRouter.delete("/deleteImage", auth, removeImageFromCloudinary);
HodRouter.put("/update-profile", auth, authorizeRole({
  allowedDesignations: ["HOD", "SUPER_HOD"],
  requiredPermissions: ["CREATE_SUBJECT"],
}), updateHodDetails);
HodRouter.post("/forgot-password", forgotPasswordController);
HodRouter.post("/verify-forgot-password-otp", verifyForgotPasswordOtp);
HodRouter.post("/reset-password", resetPassword);
HodRouter.post("/refresh-token", refreshToken);
HodRouter.get("/hod-details", auth, authorizeRole({
  allowedDesignations: ["HOD", "SUPER_HOD"],
  requiredPermissions: ["CREATE_SUBJECT"],
}), hodDetails);

//Page No 1
HodRouter.get("/all-faculties", auth, authorizeRole({
  allowedDesignations: ["HOD", "SUPER_HOD"],
  requiredPermissions: ["VIEW_FACULTY"],
}), getAllFaculties);

HodRouter.post(
  "/create-faculty",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["CREATE_FACULTY"],
  }),
  registerFacultyController,
);

//page

HodRouter.post(
  "/assign-subject",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["ASSIGN_SUBJECT"],
  }),
  assignSubjectToFaculty,
);
HodRouter.put(
  "/update-subject/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["UPDATE_SUBJECT"],
  }),
  updateSubjectController,
);
HodRouter.delete(
  "/delete-subject/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["DELETE_SUBJECT"],
  }),
  deleteSubjectController,
);
// ✅ Delete selected uploaded subjects
HodRouter.delete(
  "/delete-selected-uploaded-subjects",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["DELETE_SUBJECT"],
  }),
  deleteSelectedUploadedSubjectsController
);

// ✅ Delete ALL uploaded subjects
HodRouter.delete(
  "/delete-all-uploaded-subjects",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["DELETE_SUBJECT"],
  }),
  deleteAllUploadedSubjectsController
);
HodRouter.delete(
  "/delete-uploaded-subject/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["DELETE_SUBJECT"],
  }),
  deleteUploadedSubject
)

// ✅ Upload preview subjects (from frontend parsed Excel)
HodRouter.post(
  "/upload-preview-subjects",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["CREATE_SUBJECTS"],
  }),
  uploadPreviewSubjectsController
);

// HodRouter.get("/hod/faculties", auth, getAllFaculties);
// router.put("/update-subject/:id", authMiddleware, updateSubjectController);

// ✅ Delete a subject by ID
// router.delete("/delete-subject/:id", authMiddleware, deleteSubjectController);
HodRouter.put(
  "/faculty/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["UPDATE_FACULTY"],
  }),
  updateFacultyController,
);

HodRouter.delete(
  "/faculty/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["DELETE_FACULTY"],
  }),
  deleteFacultyController,
);
HodRouter.get(
  "/view-classes",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["VIEW_ALL_SUBJECTS"],
  }),
  getAllAssignedClasses,
);
HodRouter.get(
  "/faculty-classes/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["VIEW_ASSIGNED_SUBJECTS"],
  }),
  getFacultyAssignedClasses,
);

HodRouter.post(
  "/give-permission",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["UPDATE_FACULTY"],
  }),
  givePermissionToFaculty
);

// Page No 2 - SUBJECT MANAGEMENT
// SUBJECT MANAGEMENT

HodRouter.post(
  "/create-subject",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["CREATE_SUBJECT"],
  }),
  createSubjectController
);
HodRouter.post(
  "/bulk-create-subjects",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["CREATE_SUBJECTS"],
  }),
  bulkCreateSubjectsController
);
HodRouter.post(
  "/upload-subject-excel",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["CREATE_SUBJECTS"],
  }),
  upload.single("file"),
  uploadSubjectExcelController
);
HodRouter.get(
  "/get-uploaded-subjects",
  auth,
  getUploadedSubjectsController
);
HodRouter.get(
  "/subjects/:semester",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["VIEW_ALL_SUBJECTS"],
  }),
  getSubjectsBySemester
);

HodRouter.get(
  "/subjects-with-assignment/:semester/:section",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["VIEW_ALL_SUBJECTS"],
  }),
  getSubjectsWithAssignment
);
// HodRouter.post(
//   "/assign-subject",
//   auth,
//   authorizeRole({
//     allowedDesignations: ["HOD", "SUPER_HOD"],,
//     requiredPermissions: ["ASSIGN_SUBJECT"],
//   }),
//   assignSubject
// );
HodRouter.delete(
  "/remove-assignment/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["HOD", "SUPER_HOD"],
    requiredPermissions: ["REMOVE_SUBJECT"],
  }),
  removeAssignment
);
HodRouter.get(
 "/view-locked-results",
 auth,
 authorizeRole({allowedDesignations:["HOD","SUPER_HOD"]}),
 getLockedClassResults
)
HodRouter.get(
 "/results/previous",
 auth,
 authorizeRole({allowedDesignations:["HOD","SUPER_HOD"]}),
 viewPreviousResults
)
HodRouter.get("/results/sessions", auth, authorizeRole({allowedDesignations:["HOD","SUPER_HOD"]}), getAvailableSessions);
HodRouter.get("/results/export", auth,  authorizeRole({allowedDesignations:["HOD","SUPER_HOD"]}),exportPreviousResults);
export default HodRouter;
