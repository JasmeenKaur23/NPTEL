import UserModel from "../models/Users.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import sendEmailFun from "../config/sendEmail.js";
import VerificationEmail from "../utils/verifyEmailTemplate.js";
import generatedAcessToken from "../utils/generatedAccessToken.js";
import generatedRefreshToken from "../utils/generatedRefreshToken.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import classAssignment from "../models/classAssignment.js";
import subjectModel from "../models/subjectModel.js";
import Students from "../models/Students.js";
import prevRecord from "../models/prevRecord.js";
import ExcelJS from "exceljs";
import SubjectTemplate from "../models/subjectTemplate.js";

cloudinary.config({
  cloud_name: process.env.cloudinary_Config_Cloud_Name,
  api_key: process.env.cloudinary_Config_api_key,
  api_secret: process.env.cloudinary_Config_api_secret,
  secure: true,
});
// export async function registerHodController(request, response) {
//   try {
//     const { name, email, password, securityKey } = request.body;

//     // required fields
//     if (!name || !email || !password || !securityKey) {
//       return response.status(400).json({
//         message: "All fields required",
//         success: false,
//       });
//     }

//     // ⭐ MAIN SECURITY CHECK
//     if (securityKey !== process.env.HOD_SECRET_KEY) {
//       return response.status(403).json({
//         message: "Invalid security key",
//         success: false,
//       });
//     }

//     // check existing user
//     const existingUser = await UserModel.findOne({ email });

//     if (existingUser) {
//       return response.status(400).json({
//         message: "HOD already exists",
//         success: false,
//         error: true,
//       });
//     }

//     // hash password
//     const salt = await bcryptjs.genSalt(10);
//     const hashPassword = await bcryptjs.hash(password, salt);
//     const verifyCode = String(Math.floor(100000 + Math.random() * 900000));

//     const payload = {
//       name,
//       email,
//       otp: verifyCode,
//       otpExpires: Date.now() + 10 * 60 * 1000,
//       password: hashPassword,
//       designation: "HOD", // ✅ ADD THIS
//     };

//     const newUser = new UserModel(payload);

//     await newUser.save();

//     const verifyEmail = await sendEmailFun({
//       sendTo: email,
//       subject: "Verify Email from Ecommerce App",
//       text: "",
//       html: VerificationEmail(name, verifyCode),
//     });

//     const token = jwt.sign(
//       {
//         email: newUser.email,
//         id: newUser._id,
//       },
//       process.env.JSON_WEB_TOKEN_SECRET_KEY,
//     );

//     return response.status(200).json({
//       success: true,
//       error: false,
//       message: "User registered successfully !Please verify Your Email",
//       token: token,
//     });
//   } catch (error) {
//     return response.status(500).json({ message: error.message });
//   }
// }

export async function authWithGoogle(request, response) {
  const { name, email, password, avatar, mobile, designation } = request.body;
  try {
    const existingUser = await UserModel.findOne({ email: email });

    if (!existingUser) {
      const user = await UserModel.create({
        name: name,
        mobile: mobile,
        email: email,
        password: "null",
        avatar: avatar,
        designation: designation,
        verify_email: true,
        signUpWithGoogle: true,
      });
      await user.save();

      const accesstoken = await generatedAcessToken(user._id);
      const refreshToken = await generatedRefreshToken(user._id);

      const updatedUser = await UserModel.findByIdAndUpdate(user?._id, {
        last_login_date: new Date(),
      });

      const cookiesOption = {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      };

      response.cookie("accessToken", accesstoken, cookiesOption);
      response.cookie("refreshToken", refreshToken, cookiesOption);
      return response.json({
        message: "Login Successfully",
        error: false,
        success: true,
        data: {
          accesstoken,
          refreshToken,
        },
      });
    } else {
      const accesstoken = await generatedAcessToken(existingUser._id);
      const refreshToken = await generatedRefreshToken(existingUser._id);

      const updatedUser = await UserModel.findByIdAndUpdate(existingUser?._id, {
        last_login_date: new Date(),
      });

      const cookiesOption = {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      };

      response.cookie("accessToken", accesstoken, cookiesOption);
      response.cookie("refreshToken", refreshToken, cookiesOption);
      return response.json({
        message: "Login Successfully",
        error: false,
        success: true,
        data: {
          accesstoken,
          refreshToken,
        },
      });
    }
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
}

export async function loginHodController(request, response) {
  try {
    const { email, password } = request.body;

    const user = await UserModel.findOne({ email });

    if (!user) {
      return response.status(400).json({
        message: "HOD not Registered with these credentials",
        error: true,
        success: false,
      });
    }

    if (!["HOD", "SUPER_HOD"].includes(user.designation)) {
      return response.status(403).json({
        message: "Access denied. Not a HOD account.",
        error: true,
        success: false,
      });
    }

    if (user.status !== "Active") {
      return response.status(400).json({
        message: "Contact To Admin",
        error: true,
        success: false,
      });
    }

    const checkPassword = await bcryptjs.compare(password, user.password);

    if (!checkPassword) {
      return response.status(400).json({
        message: "Check Your Password",
        error: true,
        success: false,
      });
    }

    // ✅ ACCESS TOKEN WITH designation
    // const accesstoken = jwt.sign(
    //   {
    //     userId: user._id,
    //     designation: user.designation,
    //   },
    //   process.env.SECRET_KEY_ACCESS_TOKEN,
    //   { expiresIn: "7d" },
    // );
    const accesstoken = jwt.sign(
      {
        userId: user._id,
        designation: user.designation,
        permissions: user.permissions || [],
      },
      process.env.SECRET_KEY_ACCESS_TOKEN,
      { expiresIn: "7d" },
    );

    const refreshToken = jwt.sign(
      {
        userId: user._id,
        designation: user.designation,
      },
      process.env.SECRET_KEY_REFRESH_TOKEN,
      { expiresIn: "30d" },
    );
    // ✅ REFRESH TOKEN
    // const refreshToken = jwt.sign(
    //   {
    //     userId: user._id,
    //     designation: user.designation,
    //   },
    //   process.env.SECRET_KEY_REFRESH_TOKEN,
    //   { expiresIn: "30d" },
    // );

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

    return response.json({
      message: "HOD Login Successfully",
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
export async function hodAvatarController(request, response) {
  try {
    imagesArr = [];
    const userId = request.userId;
    const image = request.files;
    // console.log(image);

    //first remove image from cloudinary

    const user = await UserModel.findOne({ _id: userId });

    //remove img from cloudinary
    const imgUrl = user.avatar; // get ?img=... from query params

    const urlArr = imgUrl.split("/");
    const avatar_image = urlArr[urlArr.length - 1]; // sample_image.jpg
    // const folderName = urlArr[urlArr.length - 2]; // user_avatars

    const imageName = avatar_image.split(".")[0]; // sample_image

    if (imageName) {
      const res = await cloudinary.uploader.destroy(
        imageName,
        (error, result) => {
          // console.log(error, res);
        },
      );
    }

    const options = {
      use_filename: true,
      unique_filename: false,
      overwrite: false,
    };

    for (let i = 0; i < request.files?.length; i++) {
      const img = await cloudinary.uploader.upload(
        request.files[i].path,
        options,
        function (error, result) {
          // console.log(result);

          imagesArr.push(result.secure_url);
          fs.unlinkSync(`uploads/${request.files[i].filename}`);
          console.log(request.files[i].filename);
        },
      );
    }

    user.avatar = imagesArr[0];
    await user.save();

    return response.status(200).json({
      _id: userId,
      avtar: imagesArr[0],
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false,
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
export async function updateHodDetails(req, res) {
  try {
    const userId = req.userId;
    const { name, email, mobile, password } = req.body;

    // Check if HOD exists
    const userExist = await UserModel.findById(userId);

    if (!userExist) {
      return res.status(404).json({
        message: "HOD not found",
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
      message: "HOD updated successfully",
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

    if (user.otpExpires < currentTime) {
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

export async function resetPassword(request, response) {
  try {
    const { email, newPassword, confirmPassword } = request.body;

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

export async function refreshToken(req, res) {
  try {
    const refreshToken =
      req.cookies.refreshToken || req.headers.authorization?.split(" ")[1];

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token not provided",
        success: false,
      });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.SECRET_KEY_REFRESH_TOKEN,
    );

    const userId = decoded.userId; // ✅ correct

    const newAccessToken = jwt.sign(
      {
        userId,
        designation: decoded.designation,
      },
      process.env.SECRET_KEY_ACCESS_TOKEN,
      { expiresIn: "7d" },
    );

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    return res.json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    return res.status(403).json({
      message: "Invalid refresh token",
      success: false,
    });
  }
}

export async function hodDetails(request, response) {
  try {
    const userId = request.userId;
    console.log(userId);

    if (!userId) {
      return response.status(400).json({
        message: "Hod ID not found in request",
        error: true,
        success: false,
      });
    }

    const user = await UserModel.findById(userId).select(
      "-password -refresh_token",
    );

    if (!user) {
      return response.status(404).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    return response.status(200).json({
      message: "Hod details fetched successfully",
      success: true,
      error: false,
      data: {
        ...user._doc,
      },
    });
  } catch (error) {
    return response.status(500).json({
      message:
        error.message || "Internal Server Error while fetching user details",
      success: false,
      error: true,
    });
  }
}

export const getAllFaculties = async (req, res) => {
  try {
    const faculties = await UserModel.find({ designation: "FACULTY" })

      .select("-password"); // never send password

    res.status(200).json({
      success: true,
      data: faculties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// export async function registerFacultyController(request, response) {
//   try {
//     const { name, email, password } = request.body;

//     // Validate required fields
//     if (!name || !email || !password) {
//       return response.status(400).json({
//         message: "Provide name, email, and password",
//         error: true,
//         success: false,
//       });
//     }

//     // Check if faculty already exists
//     const existingUser = await UserModel.findOne({ email });
//     if (existingUser) {
//       return response.status(400).json({
//         message: "Faculty already registered with this email",
//         error: true,
//         success: false,
//       });
//     }

//     // Hash password
//     const salt = await bcryptjs.genSalt(10);
//     const hashPassword = await bcryptjs.hash(password, salt);

//     // Create faculty payload
//     const newFaculty = new UserModel({
//       name,
//       email,
//       password: hashPassword,
//       designation: "FACULTY",
//       verify_email: true, // ✅ Mark as verified by default
//     });

//     await newFaculty.save();

//     // Create JWT token
//     const token = jwt.sign(
//       {
//         email: newFaculty.email,
//         id: newFaculty._id,
//       },
//       process.env.JSON_WEB_TOKEN_SECRET_KEY,
//     );

//     return response.status(200).json({
//       success: true,
//       error: false,
//       message: "Faculty registered successfully!",
//       token,
//     });
//   } catch (error) {
//     return response.status(500).json({
//       message: error.message || "Internal Server Error",
//       error: true,
//       success: false,
//     });
//   }
// }
export async function registerFacultyController(request, response) {
  try {
    const { name, email, password } = request.body;

    // Validate required fields
    if (!name || !email || !password) {
      return response.status(400).json({
        message: "Provide name, email, and password",
        error: true,
        success: false,
      });
    }

    // Check if faculty already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return response.status(400).json({
        message: "Faculty already registered with this email",
        error: true,
        success: false,
      });
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    // Create faculty payload
    const newFaculty = new UserModel({
      name,
      email,
      password: hashPassword,
      designation: "FACULTY",
      verify_email: true, // ✅ Mark as verified by default
    });

    await newFaculty.save();

    // Create JWT token
    const token = jwt.sign(
      {
        email: newFaculty.email,
        id: newFaculty._id,
      },
      process.env.JSON_WEB_TOKEN_SECRET_KEY,
    );

    return response.status(200).json({
      success: true,
      error: false,
      message: "Faculty registered successfully!",
      token,
    });
  } catch (error) {
    return response.status(500).json({
      message: error.message || "Internal Server Error",
      error: true,
      success: false,
    });
  }
}

// };

export const assignSubjectToFaculty = async (req, res) => {
  try {
    const hodId = req.userId;

    const hod = await UserModel.findById(hodId);

    if (!hod || !["HOD", "SUPER_HOD"].includes(hod.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD or SUPER_HOD allowed",
      });
    }

    const { facultyId, semester, section, subject, subjectCode, session } =
      req.body;

    if (
      !facultyId ||
      !semester ||
      !section ||
      !subject ||
      !subjectCode ||
      !session
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const faculty = await UserModel.findOne({
      _id: facultyId,
      designation: "FACULTY",
    });

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    const alreadyAssigned = await classAssignment.findOne({
      semester,
      section: section.toUpperCase(),
      subjectCode: subjectCode.toUpperCase(),
      session,
      facultyId,
    });

    if (alreadyAssigned) {
      return res.status(400).json({
        success: false,
        message: "Subject already assigned",
      });
    }

    const assignment = await classAssignment.create({
      facultyId,
      semester,
      section: section.toUpperCase(),
      subject: subject.toUpperCase(),
      subjectCode: subjectCode.toUpperCase(),
      session,
      assignedBy: hodId,
      // assignedByName: hod.name,
    });

    res.json({
      success: true,
      message: "Subject assigned successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateFacultyController = async (req, res) => {
  try {
    const facultyId = req.params.id;
    const { name, email, mobile, status } = req.body;

    const user = await UserModel.findById(req.userId);

    if (!["HOD", "SUPER_HOD"].includes(user.designation)) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const faculty = await UserModel.findOne({
      _id: facultyId,
      designation: "FACULTY",
    });

    if (!faculty) {
      return res
        .status(404)
        .json({ success: false, message: "Faculty not found" });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (mobile) updateData.mobile = mobile;
    if (status) updateData.status = status;

    const updatedFaculty = await UserModel.findByIdAndUpdate(
      facultyId,
      updateData,
      { new: true },
    ).select("-password");

    if (!updatedFaculty) {
      return res.status(500).json({ success: false, message: "Update failed" });
    }

    // ✅ Always return JSON
    return res.json({ success: true, data: updatedFaculty });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
export const deleteFacultyController = async (req, res) => {
  try {
    const facultyId = req.params.id;

    const faculty = await UserModel.findOne({
      _id: facultyId,
      designation: "FACULTY",
    });
    const user = await UserModel.findById(req.userId);

    if (!["HOD", "SUPER_HOD"].includes(user.designation)) {
      return res.status(403).json({ success: false });
    }

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    await UserModel.findByIdAndDelete(facultyId);

    return res.json({
      success: true,
      message: "Faculty deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getFacultyAssignedClasses = async (req, res) => {
  try {
    // 1️⃣ Check HOD access
    const user = await UserModel.findById(req.userId);

    if (!user || !["HOD", "SUPER_HOD"].includes(user.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD allowed",
      });
    }

    // 2️⃣ Get faculty id from params
    const facultyId = req.params.id;

    // ⭐ 3️⃣ ADD YOUR VALIDATION HERE (THIS PART)
    const faculty = await UserModel.findOne({
      _id: facultyId,
      designation: "FACULTY",
    });

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    // 4️⃣ Fetch assignments
    const assignments = await classAssignment
      .find({ facultyId })
      .populate("facultyId", "name email")
      .lean();

    // 5️⃣ Return response
    return res.json({
      success: true,
      data: assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllAssignedClasses = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId);

    // only HOD allowed
    if (!user || !["HOD", "SUPER_HOD"].includes(user.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD allowed",
      });
    }

    // const assignments = await classAssignment
    //   .find()
    //   .populate("facultyId", "name email status");
    const classes = await classAssignment
      .find()
      .populate("facultyId", "name email"); // select fields you want

    // show faculty details

    return res.json({
      success: true,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createSubjectController = async (req, res) => {
  try {
    const hodId = req.userId;

    const hod = await UserModel.findById(hodId);

    if (!hod || !["HOD", "SUPER_HOD"].includes(hod.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD can create subject",
      });
    }

    const { semester, subjectName, subjectCode, session } = req.body;

    if (!semester || !subjectName || !subjectCode || !session) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const upperName = subjectName.toUpperCase();
    const upperCode = subjectCode.toUpperCase();

    // check duplicate name OR code
    const alreadyExists = await subjectModel.findOne({
      semester,
      $or: [{ subjectCode: upperCode }, { subjectName: upperName }],
    });

    if (alreadyExists) {
      return res.status(400).json({
        success: false,
        message: "Subject name or code already exists for this semester",
      });
    }

    const subject = await subjectModel.create({
      semester,
      subjectName: upperName,
      subjectCode: upperCode,
      session, // ← add this
      createdByID: hodId,
      createdByName: hod.name,
    });

    res.json({
      success: true,
      message: "Subject created successfully",
      data: subject,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getSubjectsBySemester = async (req, res) => {
  try {
    const semester = Number(req.params.semester); // ⭐ FIX

    const { session } = req.query; // get from query

    const subjects = await subjectModel.find({ semester, session });

    res.status(200).json({
      success: true,
      data: subjects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const bulkCreateSubjectsController = async (req, res) => {
  try {
    const hodId = req.userId;

    const hod = await UserModel.findById(hodId);

    if (!hod || !["HOD", "SUPER_HOD"].includes(hod.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD can create subjects",
      });
    }

    const { semester, subjects, session } = req.body;

    if (!semester || !subjects?.length || !session) {
      return res.status(400).json({
        success: false,
        message: "Missing required data",
      });
    }

    const created = [];
    const skipped = [];

    for (let sub of subjects) {
      const name = sub.subjectName.toUpperCase();
      const code = sub.subjectCode.toUpperCase();

      const exists = await subjectModel.findOne({
        semester,
        $or: [{ subjectName: name }, { subjectCode: code }],
      });

      if (exists) {
        skipped.push(sub);
        continue;
      }

      const newSub = await subjectModel.create({
        semester,
        subjectName: name,
        subjectCode: code,
        session,
        createdByID: hodId,
        createdByName: hod.name,
      });

      created.push(newSub);
    }

    res.json({
      success: true,
      message: "Bulk upload done",
      createdCount: created.length,
      skippedCount: skipped.length,
      data: created,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const uploadSubjectExcelController = async (req, res) => {
  try {
    const { semester } = req.body;
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Excel file required",
      });
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(req.file.path);

    const worksheet = workbook.getWorksheet(1);

    const subjects = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;

      const subjectCode = row.getCell(1).value?.toString().trim().toUpperCase();
      const subjectName = row.getCell(2).value?.toString().trim().toUpperCase();

      if (subjectCode && subjectName) {
        subjects.push({
          subjectCode,
          subjectName,
          semester,
          uploadedBy: req.userId,
        });
      }
    });
// await SubjectTemplate.insertMany(
//   parsedSubjects.map((s) => ({
//     subjectName: s.subjectName,
//     subjectCode: s.subjectCode,
//     semester, // ✅ SAVE IT
//     uploadedBy: req.userId
//   }))
// );
    // ✅ REMOVE DUPLICATES BEFORE INSERT
    const existing = await SubjectTemplate.find({
      uploadedBy: req.userId,
    });

    const existingCodes = new Set(existing.map((s) => s.subjectCode));

    const newSubjects = subjects.filter(
      (s) => !existingCodes.has(s.subjectCode),
    );

    if (newSubjects.length > 0) {
      await SubjectTemplate.insertMany(newSubjects);
    }

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: "Excel uploaded (appended)",
      count: newSubjects.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export const getUploadedSubjectsController = async (req, res) => {
  try {
    const subjects = await SubjectTemplate.find({
      uploadedBy: req.userId,
    });

    res.json({
      success: true,
      data: subjects,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getSubjectsWithAssignment = async (req, res) => {
  try {
    const { semester, section } = req.params;
    const { session } = req.query; // ← now read from query

    const subjects = await subjectModel.find({ semester, session });

    let assignmentFilter = {
      semester: Number(semester),
      section: section.toUpperCase(),
    };

    if (session) {
      assignmentFilter.session = session;
    }

    const assignments = await classAssignment
      .find(assignmentFilter)
      .populate("facultyId", "name");

    const result = subjects.map((subject) => {
      const assigned = assignments.find(
        (a) => a.subjectCode === subject.subjectCode,
      );

      return assigned
        ? {
            ...subject.toObject(),
            assigned: true,
            facultyName: assigned.facultyId?.name || "—",
            assignmentId: assigned._id,
          }
        : {
            ...subject.toObject(),
            assigned: false,
          };
    });

    res.json({ success: true, data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const removeAssignment = async (req, res) => {
  try {
    const assignmentId = req.params.id;

    const assignment = await classAssignment.findByIdAndDelete(assignmentId);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.json({
      success: true,
      message: "Subject deassigned successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const assignSubject = async (req, res) => {
  try {
    const hodId = req.userId;

    const hod = await UserModel.findById(hodId);

    if (!hod || !["HOD", "SUPER_HOD"].includes(hod.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD can assign subjects",
      });
    }

    const { subjectId, facultyId, section, semester } = req.body;

    if (!subjectId || !facultyId || !section || !semester) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const subject = await subjectModel.findById(subjectId);
    const faculty = await UserModel.findById(facultyId);

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    if (!faculty || faculty.designation !== "FACULTY") {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    const alreadyAssigned = await classAssignment.findOne({
      subjectCode: subject.subjectCode,
      semester,
      section,
    });

    if (alreadyAssigned) {
      return res.status(400).json({
        success: false,
        message: "Subject already assigned for this section",
      });
    }

    const assignment = await classAssignment.create({
      facultyId,
      facultyName: faculty.name,
      semester,
      section: section.toUpperCase(),
      subject: subject.subjectName,
      subjectCode: subject.subjectCode,
      assignedByID: hodId,
      assignedByName: hod.name,
    });

    res.json({
      success: true,
      message: "Subject assigned successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const deleteSubjectController = async (req, res) => {
  try {
    const subjectId = req.params.id;
    await subjectModel.findByIdAndDelete(subjectId);
    res.json({ success: true, message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
export const deleteSelectedUploadedSubjectsController = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid IDs provided",
      });
    }

    const result = await SubjectTemplate.deleteMany({
      _id: { $in: ids },
      uploadedBy: req.userId, // ✅ IMPORTANT (security + correctness)
    });

    res.json({
      success: true,
      deletedCount: result.deletedCount,
      message: "Selected subjects deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const deleteAllUploadedSubjectsController = async (req, res) => {
  try {
    await SubjectTemplate.deleteMany({ uploadedBy: req.userId }); // 🔥 important filter

    res.json({ success: true, message: "All subjects deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const uploadPreviewSubjectsController = async (req, res) => {
  try {
    const { subjects } = req.body;

    if (!subjects || subjects.length === 0) {
      return res.json({ success: false, message: "No data received" });
    }

    // ✅ append (no overwrite)
    const formatted = subjects.map((s) => ({
      subjectName: s.subjectName,
      subjectCode: s.subjectCode,
      fileName: s.fileName || "Manual",
    }));

    await UploadedSubject.insertMany(formatted);

    res.json({
      success: true,
      count: formatted.length,
      message: "Subjects added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const deleteUploadedSubject = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await SubjectTemplate.findOneAndDelete({
      _id: id,
      uploadedBy: req.userId, // 🔥 security + correctness
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    return res.json({
      success: true,
      message: "Subject deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const updateSubjectController = async (req, res) => {
  try {
    const subjectId = req.params.id;
    const { subjectName, subjectCode } = req.body;

    // validation
    if (!subjectName || !subjectCode) {
      return res.status(400).json({
        success: false,
        message: "Subject name and code are required",
      });
    }

    const updated = await subjectModel.findByIdAndUpdate(
      subjectId,
      {
        $set: {
          subjectName,
          subjectCode,
        },
      },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Subject not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subject updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("Update Subject Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const givePermissionToFaculty = async (req, res) => {
  try {
    const hodId = req.userId; // ✅ correct

    const user = await UserModel.findById(req.userId);

    if (!["HOD", "SUPER_HOD"].includes(user.designation)) {
      return res.status(403).json({
        success: false,
        message: "Only HOD or SUPER_HOD can assign permissions",
      });
    }
    console.log("Headers:", req.headers);
    console.log("Body:", req.body);
    const { facultyId, permissions } = req.body;
    console.log("facultyId", facultyId);
    if (!facultyId || !Array.isArray(permissions)) {
      return res.status(400).json({
        success: false,
        message: "Provide facultyId and permissions array",
      });
    }

    const faculty = await UserModel.findOne({
      _id: facultyId,
      designation: "FACULTY",
    });

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    faculty.permissions = permissions;
    await faculty.save();

    return res.json({
      success: true,
      message: "Permissions updated successfully",
      data: {
        facultyId: faculty._id,
        permissions: faculty.permissions,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export const getLockedClassResults = async (req, res) => {
  try {
    const students = await Students.find().populate({
      path: "facultyId",
      select: "name",
    });

    res.json({
      success: true,
      data: students,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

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
    const dbSessions = await prevRecord.distinct("session");

    const currentYear = new Date().getFullYear();
    const startYear = 2026;
    const futureYears = 10;

    const generatedSessions = [];

    for (let y = startYear; y <= currentYear + futureYears; y++) {
      generatedSessions.push(`${y}-01_${y}-06`);
      generatedSessions.push(`${y}-07_${y}-12`);
    }

    // merge DB + generated sessions
    const allSessions = Array.from(
      new Set([...dbSessions, ...generatedSessions]),
    );

    // sort properly
    allSessions.sort();

    res.json({
      success: true,
      data: allSessions,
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
