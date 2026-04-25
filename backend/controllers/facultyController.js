import UserModel from "../models/Users.js";
import bcryptjs from "bcryptjs";
import generatedAcessToken from "../utils/generatedAccessToken.js";
import generatedRefreshToken from "../utils/generatedRefreshToken.js";
import classAssignment from "../models/classAssignment.js";
import Students from "../models/Students.js";
import ExcelJS from "exceljs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import sendEmailFun from "../config/sendEmail.js";
import VerificationEmail from "../utils/verifyEmailTemplate.js";
import prevRecord from "../models/prevRecord.js";

cloudinary.config({
  cloud_name: process.env.cloudinary_Config_Cloud_Name,
  api_key: process.env.cloudinary_Config_api_key,
  api_secret: process.env.cloudinary_Config_api_secret,
  secure: true,
});


// export async function loginFacultyController(request, response) {
//   try {
//     const { email, password } = request.body;

//     const user = await UserModel.findOne({ email });

//     if (!user) {
//       return response.status(400).json({
//         message: "FACULTY not Registered",
//         error: true,
//         success: false,
//       });
//     }

//     // ROLE CHECK
//     if (user.designation !== "FACULTY") {
//       return response.status(403).json({
//         message: "Access denied. Not a FACULTY account",
//         error: true,
//         success: false,
//       });
//     }

//     // ACCOUNT STATUS CHECK
//     if (user.status !== "Active") {
//       return response.status(400).json({
//         message: "Contact To Admin",
//         error: true,
//         success: false,
//       });
//     }

//     // PASSWORD CHECK
//     const checkPassword = await bcryptjs.compare(password, user.password);

//     if (!checkPassword) {
//       return response.status(400).json({
//         message: "Check Your Password",
//         error: true,
//         success: false,
//       });
//     }

//     // ACCESS TOKEN
//     const accesstoken = jwt.sign(
//       {
//         userId: user._id,
//         designation: user.designation,
//       },
//       process.env.SECRET_KEY_ACCESS_TOKEN,
//       { expiresIn: "7d" },
//     );

//     // REFRESH TOKEN
//     const refreshToken = jwt.sign(
//       {
//         userId: user._id,
//         designation: user.designation,
//       },
//       process.env.SECRET_KEY_REFRESH_TOKEN,
//       { expiresIn: "30d" },
//     );

//     await UserModel.findByIdAndUpdate(user._id, {
//       last_login_date: new Date(),
//     });

//     const cookiesOption = {
//       httpOnly: true,
//       secure: true,
//       sameSite: "None",
//     };

//     response.cookie("accessToken", accesstoken, cookiesOption);
//     response.cookie("refreshToken", refreshToken, cookiesOption);

//     return response.json({
//       message: "FACULTY Login Successfully",
//       error: false,
//       success: true,
//       data: {
//         accesstoken,
//         refreshToken,
//         designation: user.designation,
//       },
//     });
//   } catch (error) {
//     return response.status(500).json({
//       message: error.message,
//       error: true,
//       success: false,
//     });
//   }
// }
export async function loginFacultyController(request, response) {
  try {
    const { email, password } = request.body;

    const user = await UserModel.findOne({ email });

    if (!user) {
      return response.status(400).json({
        message: "FACULTY not Registered",
        error: true,
        success: false,
      });
    }

    // ROLE CHECK
    if (user.designation !== "FACULTY") {
      return response.status(403).json({
        message: "Access denied. Not a FACULTY account",
        error: true,
        success: false,
      });
    }

    // ACCOUNT STATUS CHECK
    if (user.status !== "Active") {
      return response.status(400).json({
        message: "Contact To Admin",
        error: true,
        success: false,
      });
    }

    // PASSWORD CHECK
    const checkPassword = await bcryptjs.compare(password, user.password);

    if (!checkPassword) {
      return response.status(400).json({
        message: "Check Your Password",
        error: true,
        success: false,
      });
    }

    // ACCESS TOKEN
    const accesstoken = jwt.sign(
      {
        userId: user._id,
        designation: user.designation,
      },
      process.env.SECRET_KEY_ACCESS_TOKEN,
      { expiresIn: "7d" },
    );

    // REFRESH TOKEN
    const refreshToken = jwt.sign(
      {
        userId: user._id,
        designation: user.designation,
      },
      process.env.SECRET_KEY_REFRESH_TOKEN,
      { expiresIn: "30d" },
    );

    await UserModel.findByIdAndUpdate(user._id, {
      last_login_date: new Date(),
    });

    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    response.cookie("accessToken", accesstoken, cookiesOption);
    response.cookie("refreshToken", refreshToken, cookiesOption);



    // FIRST LOGIN CHECK

    if (user.isFirstLogin) {
      return response.status(200).json({
        message: "Pls Change Your Password",
        error: false,
        success: true,
        firstLogin: true,
        data: {
          accesstoken,
          refreshToken,
          designation: user.designation,
        },
      })
    }


    return response.json({
      message: "FACULTY Login Successfully",
      error: false,
      success: true,
      data: {
        accesstoken,
        refreshToken,
        designation: user.designation,
      },
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message,
      error: true,
      success: false,
    });
  }
}
export async function updateFacultyDetails(req, res) {
  try {
    const userId = req.userId;
    const { name, email, mobile, password } = req.body;

    // Check if HOD exists
    const userExist = await UserModel.findById(userId);

    if (!userExist) {
      return res.status(404).json({
        message: "Fcaulty not found",
        success: false,
        error: true,
      });
    }

    // Prepare update object (only update provided fields)
    const updateData = {};

    if (name) updateData.name = name;
    if (mobile) updateData.mobile = mobile;
    if (email) updateData.email = email;

    // If password update needed
    if (password) {
      const salt = await bcryptjs.genSalt(10);
      updateData.password = await bcryptjs.hash(password, salt);

      updateData.isFirstLogin = false;
    }

    // Update user
    const updatedUser = await UserModel.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    // Send verification email if email changed
    if (email && email !== userExist.email) {
      await sendEmailFun({
        sendTo: email,
        subject: "Verify email from App",
        text: "Please verify your email.",
      });
    }

    return res.json({
      message: "Updated successfully",
      success: true,
      error: false,
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        mobile: updatedUser.mobile,
        avatar: updatedUser.avatar,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
      success: false,
      error: true,
    });
  }
}
export async function resetPassword(request, response) {
  try {
    const { email, newPassword, confirmPassword } = request.body;

    console.log("BODY:", request.body);

    if (!email || !newPassword || !confirmPassword) {
      return response.status(400).json({
        message: "Provide email, new password and confirm password",
        error: true,
        success: false,
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return response.status(400).json({
        message: "Email not registered",
        error: true,
        success: false,
      });
    }

    if (newPassword !== confirmPassword) {
      return response.status(400).json({
        message: "Passwords do not match",
        error: true,
        success: false,
      });
    }

    const salt = await bcryptjs.genSalt(10);
    user.password = await bcryptjs.hash(newPassword, salt);
    user.signUpWithGoogle = false;

    user.isFirstLogin = false;
    await user.save();

    return response.status(200).json({
      message: "Password reset successfully! Please login again.",
      success: true,
      error: false,
    });
  } catch (error) {
    return response.status(500).json({
      message:
        error.message || "Internal Server Error while resetting password",
      success: false,
      error: true,
    });
  }
}

export async function logoutController(request, response) {
  try {
    const userid = request.userId; // auth middleware
    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    response.clearCookie("accessToken", cookiesOption);
    response.clearCookie("refreshToken", cookiesOption);
    await UserModel.findByIdAndUpdate(userid, { refresh_token: "" });

    return response.json({
      message: "Logout Successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(400).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

//image upload
var imagesArr = [];
export async function FacultyAvatarController(request, response) {
  try {
    const userId = request.userId;
    const user = await UserModel.findById(userId);

    let imagesArr = [];

    const options = {
      use_filename: true,
      unique_filename: false,
      overwrite: false,
    };

    for (let i = 0; i < request.files?.length; i++) {
      const result = await cloudinary.uploader.upload(
        request.files[i].path,
        options,
      );

      imagesArr.push(result.secure_url);

      fs.unlinkSync(`uploads/${request.files[i].filename}`);
    }

    // save avatar
    user.avatar = imagesArr[0];
    await user.save();

    return response.status(200).json({
      success: true,
      avatar: imagesArr[0],
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message,
      success: false,
    });
  }
}

export async function facultyDetailsController(req, res) {
  try {
    const userId = req.userId;

    const faculty = await UserModel.findById(userId).select("-password");

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    return res.json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export async function removeImageFromCloudinary(request, response) {
  try {
    const imgUrl = request.query.img; // get ?img=... from query params

    if (!imgUrl) {
      return response.status(400).json({
        message: "Image URL not provided",
        success: false,
        error: true,
      });
    }

    // ✅ Extract public_id from the Cloudinary URL
    // Example URL: https://res.cloudinary.com/demo/image/upload/v1728392812/user_avatars/sample_image.jpg
    // We need to extract: user_avatars/sample_image (without extension)
    const urlArr = imgUrl.split("/");
    const image = urlArr[urlArr.length - 1]; // sample_image.jpg
    // const folderName = urlArr[urlArr.length - 2]; // user_avatars

    const imageName = image.split(".")[0]; // sample_image

    if (imageName) {
      const res = await cloudinary.uploader.destroy(
        imageName,
        (error, result) => {
          // console.log(error, res);
        },
      );

      if (res) {
        response.status(200).send(res);
      }
    }
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal Server Error while deleting image",
      success: false,
      error: true,
    });
  }
}
//update user


export async function forgotPasswordController(req, res) {
  try {
    const { email } = req.body;

    // Check email provided
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
        success: false,
        error: true,
      });
    }

    const user = await UserModel.findOne({ email: email.trim() });

    if (!user) {
      return res.status(400).json({
        message: "Email not registered",
        success: false,
        error: true,
      });
    }

    // Generate OTP
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = verifyCode;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    await user.save();

    // Send Email
    await sendEmailFun({
      sendTo: email,
      subject: "Verify OTP",
      text: `Your OTP is ${verifyCode}`,
      html: VerificationEmail(user.name, verifyCode),
    });

    return res.status(200).json({
      message: "OTP sent to your email",
      success: true,
      error: false,
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: true,
    });
  }
}
export async function verifyForgotPasswordOtp(request, response) {
  try {
    const { email, otp } = request.body;
    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return response.status(400).json({
        message: "'Email Not Available",
        error: true,
        success: false,
      });
    }

    if (!email || !otp) {
      return response.status(400).json({
        message: "provide required field otp and email",
        error: true,
        success: false,
      });
    }

    if (otp !== user.otp) {
      return response.status(400).json({
        message: "otp doesnot match",
        error: true,
        success: false,
      });
    }

    const currentTime = new Date().toISOString();

    if (user.otpExpires < Date.now()) {
      return response.status(400).json({
        message: "OTP time limit exceeded",
        error: true,
        success: false,
      });
    }

    user.otp = "";
    user.otpExpires = "";

    await user.save();

    return response.status(200).json({
      message: "OTP verified success",
      error: false,
      success: true,
    });
  } catch (error) {
    return response.status(400).json({
      message: "OTP verified not error ",
      error: true,
      success: false,
    });
  }
}



export async function refreshToken(request, response) {
  try {
    const refreshToken =
      request.cookies.refreshToken ||
      request?.headers?.authorization?.split(" ")[1];

    if (!refreshToken) {
      return response.status(401).json({
        message: "Refresh token not provided",
        error: true,
        success: false,
      });
    }

    // Verify the refresh token
    const verifyToken = await jwt.verify(
      refreshToken,
      process.env.SECRET_KEY_REFRESH_TOKEN,
    );

    if (!verifyToken) {
      return response.status(403).json({
        message: "Invalid or expired refresh token",
        error: true,
        success: false,
      });
    }

    const userId = verifyToken?.userId;

    const newAccessToken = await generatedAcessToken(userId);

    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    };

    response.cookie("accessToken", newAccessToken, cookiesOption);

    return response.status(200).json({
      message: "Access token refreshed successfully",
      success: true,
      error: false,
      data: {
        accessToken: newAccessToken,
      },
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal Server Error while refreshing token",
      success: false,
      error: true,
    });
  }
}
function getCurrentSession() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  return month <= 6 ? `${year}-01_${year}-06` : `${year}-07_${year}-12`;
}

export async function viewClassesController(req, res) {
  try {
    const facultyId = req.userId;
    const { subject, semester, section, session } = req.query;

    let filter = { facultyId };

    if (session) filter.session = session;
    if (subject) {
      filter.$or = [
        { subjectName: { $regex: subject, $options: "i" } },
        { subjectCode: { $regex: subject, $options: "i" } },
      ];
    }
    if (semester) filter.semester = Number(semester);
    if (section) filter.section = section;

    // ❌ REMOVED: lockedClassIds logic completely

    const classes = await classAssignment.find(filter);

    return res.json({
      success: true,
      count: classes.length,
      data: classes,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export async function uploadStudentsController(req, res) {
  try {
    const { classId } = req.body;
    const facultyId = req.userId;

    const assignedClass = await classAssignment.findOne({
      _id: classId,
      facultyId: facultyId,
    });

    if (!assignedClass) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this class",
      });
    }

    const session = assignedClass.session; // ✅ correct
    console.log("CLASS SESSION:", session);

    // ✅ file check
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Excel file is required",
      });
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(req.file.path);

    const worksheet = workbook.getWorksheet(1);

    const students = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;

      students.push({
        rollNo: row.getCell(1).value,
        name: row.getCell(2).value,

        classId: assignedClass._id,
        subject: assignedClass.subject,
        semester: assignedClass.semester,
        section: assignedClass.section,
        facultyId: assignedClass.facultyId,

        session: session, // ✅ correct
      });
    });

    await Students.insertMany(students);

    // ✅ delete uploaded file (important)
    if (req.file?.path) {
      fs.unlinkSync(req.file.path);
    }

    res.json({
      success: true,
      message: "Students uploaded successfully",
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// export async function uploadStudentMarksController(req, res) {
//   try {
//     const {
//       rollNo, // ← ADD THIS
//       classId,
//       nptelInternal = 0,
//       nptelExternal = 0,
//       collegeExternalManual,
//       nptelExternalAbsent = false,
//       collegeExternalAbsent = false,
//       isEnrolled,
//       isRegistered,
//     } = req.body;
//     if (!rollNo) {
//       return res.json({
//         success: false,
//         message: "rollNo is required",
//       });
//     }

//     const student = await Students.findOne({ rollNo: rollNo }); // ← use rollNo from body

//     if (!student) {
//       return res.json({
//         success: false,
//         message: "Student not found",
//       });
//     }
//     // const student = await Students.findOne({ rollNo: req.params.rollNo });

//     if (!student) {
//       return res.json({
//         success: false,
//         message: "Student not found",
//       });
//     }

//     if (student.isLocked) {
//       return res.json({
//         success: false,
//         message: "Marks are locked",
//       });
//     }

//     // ✅ ALWAYS KEEP SESSION SAFE (important for your system)
//     if (!student.session) {
//       return res.json({
//         success: false,
//         message: "Session missing for student",
//       });
//     }

//     // -------------------------
//     // SAFE TYPE CONVERSION
//     // -------------------------
//     const internal25 = Number(nptelInternal) || 0;
//     const external75 = Number(nptelExternal) || 0;
//     const manualMarks = Number(collegeExternalManual) || 0;

//     // -------------------------
//     // SAVE BASIC DATA (SAFE UPDATE)
//     // -------------------------
//     if (isEnrolled !== undefined) student.isEnrolled = isEnrolled;
//     if (isRegistered !== undefined) student.isRegistered = isRegistered;

//     student.nptelInternal = internal25;
//     student.nptelExternal = external75;

//     student.nptelExternalAbsent = Boolean(nptelExternalAbsent);
//     student.collegeExternalAbsent = Boolean(collegeExternalAbsent);

//     // -------------------------
//     // 1️⃣ INTERNAL CONVERSION (25 → 40)
//     // -------------------------
//     const internal40 = (internal25 / 25) * 40;

//     // -------------------------
//     // 2️⃣ EXTERNAL LOGIC (75 → 60)
//     // -------------------------
//     // let external60 = 0;
//     // -------------------------
//     // ============================
// // 2️⃣ EXTERNAL LOGIC (75 → 60)  - FIXED & IMPROVED
// // ============================
// let external60 = 0;

// if (student.collegeExternalAbsent) {
//   external60 = 0;
// } 
// // 🔥 PRIORITY 1: Use manual college marks if faculty entered anything
// else if (collegeExternalManual !== undefined && 
//          collegeExternalManual !== null && 
//          collegeExternalManual !== "" && 
//          manualMarks > 0) {
  
//   external60 = manualMarks;                    // ← Use raw college marks
// } 
// // Priority 2: NPTEL is absent → use manual or 0
// else if (student.nptelExternalAbsent) {
//   external60 = manualMarks || 0;
// } 
// // Priority 3: Not enrolled or not registered → use manual
// else if (!student.isEnrolled || !student.isRegistered) {
//   external60 = manualMarks || 0;
// } 
// // Priority 4: Fallback to NPTEL conversion ONLY if no manual marks provided
// else {
//   external60 = (external75 / 75) * 60;
// }

// // Optional strong override: If NPTEL failed but manual marks entered → always allow override
// if (external75 < 30 && manualMarks > 0) {
//   external60 = manualMarks;
// }
//     // if (student.collegeExternalAbsent) {
//     //   external60 = 0;
//     // } else if (!student.isEnrolled) {
//     //   external60 = manualMarks;
//     // } else if (student.isEnrolled && !student.isRegistered) {
//     //   external60 = manualMarks;
//     // } else {
//     //   if (student.nptelExternalAbsent) {
//     //     external60 = manualMarks;
//     //   } else {
//     //     external60 = (external75 / 75) * 60;

//     // NPTEL fail → allow override
//     //   if (external75 < 30 && collegeExternalManual !== undefined) {
//     //     external60 = manualMarks;
//     //   }
//     // }
//     // }

//     // -------------------------
//     // 3️⃣ REDISTRIBUTION (40-60 split)
//     // -------------------------
//     // let collegeInternal = 0;
//     // let collegeExternal = 0;

//     // if (student.collegeExternalAbsent) {
//     //   collegeInternal = internal40 * 0.4;
//     //   collegeExternal = 0;
//     // } else {
//     //   const tempTotal = internal40 + external60;

//     //   if (tempTotal === 0) {
//     //     collegeInternal = 0;
//     //     collegeExternal = 0;
//     //   } else {
//     //     collegeInternal = tempTotal * 0.4;
//     //     collegeExternal = tempTotal * 0.6;
//     //   }
//     // }
// // 3️⃣ REDISTRIBUTION
// let collegeInternal = 0;
// let collegeExternal = 0;

// if (student.collegeExternalAbsent) {
//   collegeInternal = internal40 * 0.4;
//   collegeExternal = 0;
// } else {
//   const tempTotal = internal40 + external60;

//   if (tempTotal === 0) {
//     collegeInternal = 0;
//     collegeExternal = 0;
//   } else {
//     collegeInternal = Number((tempTotal * 0.4).toFixed(2));
//     collegeExternal = Number((tempTotal * 0.6).toFixed(2));
//   }
// }
//     // -------------------------
//     // 4️⃣ ROUNDING
//     // -------------------------
//     collegeInternal = Number(collegeInternal.toFixed(2));
//     collegeExternal = Number(collegeExternal.toFixed(2));

//     const total = Number((collegeInternal + collegeExternal).toFixed(2));

//     // -------------------------
//     // 5️⃣ CERTIFICATION
//     // -------------------------
//     const isCertified =
//       student.isEnrolled &&
//       student.isRegistered &&
//       !student.nptelExternalAbsent &&
//       internal25 >= 10 &&
//       external75 >= 30;

//     // -------------------------
//     // 6️⃣ RESULT STATUS
//     // -------------------------
//     let resultStatus = "FAIL";

//     if (student.collegeExternalAbsent) {
//       resultStatus = "ABSENT";
//     } else if (collegeInternal >= 16 && collegeExternal >= 27) {
//       resultStatus = "PASS";
//     }

//     // -------------------------
//     // SAVE FINAL
//     // -------------------------
//     student.collegeInternal = collegeInternal;
//     student.collegeExternal = collegeExternal;
//     student.total = total;

//     student.resultStatus = resultStatus;
//     student.isCertified = isCertified;
//     student.marksEntered = true;
// student.collegeExternalRaw = manualMarks;     // save what faculty actually entered
// student.nptelExternalRaw = external75;        // optional
//     await student.save();

//     return res.json({
//       success: true,
//       message: "Marks uploaded successfully",
//       data: student,
//     });
//   } catch (err) {
//     console.error("Marks Upload Error:", err);

//     return res.status(500).json({
//       success: false,
//       message: err.message || "Server error",
//     });
//   }
// }
export async function uploadStudentMarksController(req, res) {
  try {
    const {
      rollNo,
      classId,
      nptelInternal = 0,
      nptelExternal = 0,
      collegeExternalManual,
      nptelExternalAbsent = false,
      collegeExternalAbsent = false,
      isEnrolled,
      isRegistered,
    } = req.body;

    if (!rollNo || !classId) {
      return res.json({
        success: false,
        message: "rollNo and classId are required",
      });
    }

    // ✅ FIX: FIND USING rollNo + classId (NOT JUST rollNo)
    const student = await Students.findOne({ rollNo, classId });

    if (!student) {
      return res.json({
        success: false,
        message: "Student not found for this subject",
      });
    }

    // ✅ FIX: LOCK CHECK PER SUBJECT (already correct field, just wrong query before)
    if (student.isLocked) {
      return res.json({
        success: false,
        message: "Marks are locked for this subject",
      });
    }

    if (!student.session) {
      return res.json({
        success: false,
        message: "Session missing for student",
      });
    }

    // -------------------------
    // TYPE SAFE
    // -------------------------
    const internal25 = Number(nptelInternal) || 0;
    const external75 = Number(nptelExternal) || 0;
    const manualMarks = Number(collegeExternalManual) || 0;

    // -------------------------
    // BASIC FLAGS
    // -------------------------
    if (isEnrolled !== undefined) student.isEnrolled = isEnrolled;
    if (isRegistered !== undefined) student.isRegistered = isRegistered;

    student.nptelInternal = internal25;
    student.nptelExternal = external75;

    student.nptelExternalAbsent = Boolean(nptelExternalAbsent);
    student.collegeExternalAbsent = Boolean(collegeExternalAbsent);

    // -------------------------
    // RAW SAVE
    // -------------------------
    student.nptelInternalRaw = internal25;
    student.nptelExternalRaw = external75;
    student.collegeExternalRaw = manualMarks;

    // -------------------------
    // 1️⃣ INTERNAL (25 → 40)
    // -------------------------
    const internal40 = (internal25 / 25) * 40;

    // -------------------------
    // 2️⃣ EXTERNAL (75 → 60)
    // -------------------------
    let external60 = 0;

    if (student.collegeExternalAbsent) {
      external60 = 0;
    } 
    else if (manualMarks > 0) {
      external60 = manualMarks;
    } 
    else if (student.nptelExternalAbsent) {
      external60 = 0;
    } 
    else if (!student.isEnrolled || !student.isRegistered) {
      external60 = manualMarks || 0;
    } 
    else {
      external60 = (external75 / 75) * 60;
    }

    // fail override
    if (external75 < 30 && manualMarks > 0) {
      external60 = manualMarks;
    }

    // -------------------------
    // 3️⃣ REDISTRIBUTION
    // -------------------------
    let collegeInternal = 0;
    let collegeExternal = 0;

    if (student.collegeExternalAbsent) {
      collegeInternal = internal40 * 0.4;
      collegeExternal = 0;
    } else {
      const totalTemp = internal40 + external60;

      if (totalTemp === 0) {
        collegeInternal = 0;
        collegeExternal = 0;
      } else {
        collegeInternal = Number((totalTemp * 0.4).toFixed(2));
        collegeExternal = Number((totalTemp * 0.6).toFixed(2));
      }
    }

    const total = Number((collegeInternal + collegeExternal).toFixed(2));

    // -------------------------
    // 4️⃣ CERTIFICATION
    // -------------------------
    const isCertified =
      student.isEnrolled &&
      student.isRegistered &&
      !student.nptelExternalAbsent &&
      internal25 >= 10 &&
      external75 >= 30;

    // -------------------------
    // 5️⃣ RESULT
    // -------------------------
    let resultStatus = "FAIL";

    if (student.collegeExternalAbsent) {
      resultStatus = "ABSENT";
    } else if (collegeInternal >= 16 && collegeExternal >= 27) {
      resultStatus = "PASS";
    }

    // -------------------------
    // FINAL SAVE
    // -------------------------
    student.collegeInternal = collegeInternal;
    student.collegeExternal = collegeExternal;
    student.total = total;

    student.resultStatus = resultStatus;
    student.isCertified = isCertified;
    student.marksEntered = true;

    await student.save();

    return res.json({
      success: true,
      message: "Marks uploaded successfully",
      data: student,
    });

  } catch (err) {
    console.error("Marks Upload Error:", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Server error",
    });
  }
}
export async function updateStudentStatus(req, res) {
  try {
    const { rollNo } = req.params;

    const { isEnrolled, isRegistered } = req.body;

    const student = await Students.findOne({ rollNo });

    if (!student) {
      return res.json({
        success: false,
        message: "Student not found",
      });
    }

    if (isEnrolled !== undefined) {
      student.isEnrolled = isEnrolled;
    }

    if (isRegistered !== undefined) {
      student.isRegistered = isRegistered;
    }

    await student.save();

    res.json({
      success: true,
      message: "Student status updated Successfully",
      data: student,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export async function viewStudentsController(req, res) {
  try {
    const facultyId = req.userId;
    const { classId, semester, section, subject } = req.query;

    // Step 1 — get classes assigned to faculty
    //     const assignedClasses = await classAssignment.find({ facultyId });
    // const allowedClassIds = assignedClasses.map(c => c._id);

    const allowedClassIds = await classAssignment
      .find({ facultyId })
      .distinct("_id");

    // Step 2 — build filter (SECURE)
    // Step 2 — build filter (SECURE + CLEAN)

    let baseClassFilter = { $in: allowedClassIds };

    // if specific class requested → verify access
    if (classId) {
      if (!allowedClassIds.some((id) => id.toString() === classId)) {
        return res.status(403).json({
          success: false,
          message: "Invalid class access",
        });
      }

      baseClassFilter = classId;
    }

    const filter = {
      classId: baseClassFilter,

      ...(semester && { semester: Number(semester) }),

      ...(section && { section }),

      ...(subject && {
        subject: { $regex: subject, $options: "i" },
      }),
    };

    // Step 3 — fetch students
    const students = await Students.find(filter);

    return res.json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function lockEntireClass(req, res) {
  try {
    const { classId } = req.params;
    const { session } = req.body;

    await Students.updateMany(
      { classId, session },
      { $set: { isResultLocked: true } },
    );

    return res.json({
      success: true,
      message: "Class locked successfully",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}
// export async function lockStudentMarks(req, res) {
//   try {
//     const { rollNo } = req.params;
//     const { classId, session } = req.body;

//     const student = await Students.findOne({
//       rollNo,
//       classId,
//       session, // ✅ IMPORTANT
//     });

//     if (!student) {
//       return res.json({
//         success: false,
//         message: "Student not found",
//       });
//     }

//     student.isLocked = true;
//     await student.save();

//     res.json({
//       success: true,
//       message: "Marks locked successfully",
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// }
export const lockStudentMarks = async (req, res) => {
  try {
    const { rollNo } = req.params;
    const { classId } = req.body;

    const student = await Students.findOne({ rollNo, classId });

    if (!student) {
      return res.json({ success: false, message: "Student not found" });
    }

    student.isLocked = true;

    await student.save();

    return res.json({
      success: true,
      message: "Marks locked successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



export async function lockClassResult(req, res) {
  try {
    const { classId, session } = req.body;

    // 1. Get all students
    const students = await Students.find({ classId, session });

    if (!students.length) {
      return res.json({ success: false, message: "No students found" });
    }

    // 2. Lock them
    await Students.updateMany(
      { classId, session },
      { $set: { isLocked: true } }
    );
const classData = await classAssignment.findById(classId);
    // 3. 🔥 INSERT INTO prevRecord
const recordsToInsert = students.map((s) => ({
  classId,
  session,
  facultyId: req.userId,

  rollNo: s.rollNo,
  name: s.name,

  // ✅ ADD THESE (IMPORTANT)
  collegeInternal: s.collegeInternal,
  collegeExternal: s.collegeExternal,

  total: s.total,
  resultStatus: s.resultStatus,

  // ✅ also keep these (for UI)
  subject: classData?.subject,
  semester: classData?.semester,
  section: classData?.section,
 session: session   // ✅ use request session
}));

    await prevRecord.insertMany(recordsToInsert);

    return res.json({
      success: true,
      data:recordsToInsert,
      message: "Locked & archived successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
// working woeking
// export const lockClassResult = async (req, res) => {
//   try {
//     const { classId, session } = req.body;   // ← Get session from body

//     if (!classId || !session) {
//       return res.json({
//         success: false,
//         message: "classId and session are required"
//       });
//     }

//     const students = await Students.find({ classId, session });

//     if (!students.length) {
//       return res.json({ success: false, message: "No students found for this class & session" });
//     }

//     // Save to history
//     const historyData = students.map(student => ({
//       rollNo: student.rollNo,
//       name: student.name,
//       // ... other fields
//       session: student.session,
//       classId: student.classId,
//     }));

//     await prevRecord.insertMany(historyData, { ordered: false });

//     // Lock students
//     await Students.updateMany(
//       { classId, session },
//       { $set: { isLocked: true, isResultLocked: true } }
//     );

//     return res.json({
//       success: true,
//       message: "Results locked successfully and moved to history",
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
export async function viewPreviousResults(req, res) {
  try {
    const { classId, session } = req.query;

    if (!session) {
      return res.status(400).json({
        success: false,
        message: "Session is required",
      });
    }

    let filter = { session };

    // Optional class filter
    if (classId) {
      filter.classId = classId;
    }

    // 🔥 ROLE-BASED CONTROL
    if (req.userRole === "FACULTY") {
      filter.facultyId = req.userId; // restrict
    }

    const records = await prevRecord.find(filter);

    return res.json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export async function getAvailableSessions(req, res) {
  try {
    const sessions = await prevRecord.distinct("session");

    res.json({
      success: true,
      data: sessions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function exportPreviousResults(req, res) {
  try {
    const { classId, session } = req.query;

    const records = await prevRecord.find({ classId, session });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Results");

    sheet.columns = [
      { header: "Roll No", key: "rollNo" },
      { header: "Name", key: "name" },
      { header: "Total", key: "total" },
      { header: "Status", key: "resultStatus" },
    ];

    records.forEach((r) => sheet.addRow(r));

    res.setHeader("Content-Disposition", "attachment; filename=results.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export async function deleteStudentsByClass(req, res) {
  try {
    const facultyId = req.userId;
    const { classId } = req.params;

    if (!classId) {
      return res.status(400).json({
        success: false,
        message: "classId is required",
      });
    }

    // ✅ SECURITY: check faculty owns class
    const assignedClass = await classAssignment.findOne({
      _id: classId,
      facultyId,
    });

    if (!assignedClass) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this class students",
      });
    }

    // ✅ DELETE ALL STUDENTS OF CLASS
    const result = await Students.deleteMany({ classId });

    return res.json({
      success: true,
      message: `${result.deletedCount} students deleted successfully`,
    });
  } catch (error) {
    console.error("Delete students error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
// Simple list of failed students
export async function exportFailedStudents(req, res) {
  try {
    const { classId, session } = req.query;

    const students = await Students.find({
      classId,
      session,
      isLocked: true,
      resultStatus: { $in: ["FAIL", "ABSENT"] },
    }).lean();

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Failed Students");

    sheet.columns = [
      { header: "Roll No", key: "rollNo" },
      { header: "Name", key: "name" },
      { header: "Internal", key: "collegeInternal" },
      { header: "External", key: "collegeExternal" },
      { header: "Total", key: "total" },
      { header: "Status", key: "resultStatus" },
    ];

    students.forEach((s) => sheet.addRow(s));

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=failed_students.xlsx",
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
// export const lockClassResult = async (req, res) => {
//   try {

//     const { classId } = req.body;

//     // lock all students of that class
//     await Students.updateMany(
//       { classId },
//       { $set: { isLocked: true } }
//     );

//     res.json({
//       success: true,
//       message: "Class result locked successfully"
//     });

//   } catch (error) {
//     res.json({
//       success: false,
//       message: "Error locking class result"
//     });
//   }
