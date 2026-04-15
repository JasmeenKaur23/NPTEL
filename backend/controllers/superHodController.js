
import UserModel from "../models/Users.js";
import bcryptjs from "bcryptjs";
import sendEmailFun from "../config/sendEmail.js";
import VerificationEmail from "../utils/verifyEmailTemplate.js";
import jwt from "jsonwebtoken";

export async function registerSuperHodController(req, res) {

  try {

    const { name, email, password, securityKey } = req.body;

    if (!name || !email || !password || !securityKey) {
      return res.status(400).json({
        success:false,
        message:"All fields required"
      });
    }
console.log("process.env.SUPER_HOD_SECRET",process.env.SUPER_HOD_SECRET);

    if (securityKey !== process.env.SUPER_HOD_SECRET) {
      return res.status(403).json({
        success:false,
      
        message:"Invalid security key"
      });
    }

    const existing = await UserModel.findOne({ email });

    if (existing) {
      return res.status(400).json({
        success:false,
        message:"User already exists"
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    const user = await UserModel.create({
      name,
      email,
      password:hashPassword,
      designation:"SUPER_HOD",
      verify_email:true
    });

    res.json({
      success:true,
      message:"Super HOD created",
      data:user
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

}
export async function registerHodController(req, res) {
  try {
    const { name, email, password, mobile, securityKey } = req.body;

    if (!name || !email || !password || !mobile || !securityKey) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    if (securityKey !== process.env.HOD_SECRET) {
      return res.status(403).json({
        success: false,
        message: "Invalid security key",
      });
    }

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "HOD already exists",
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash(password, salt);

    const newUser = new UserModel({
      name,
      email,
      mobile,
      password: hashPassword,
      designation: "HOD",
    });

    await newUser.save();

    const token = jwt.sign(
      { email: newUser.email, id: newUser._id },
      process.env.JSON_WEB_TOKEN_SECRET_KEY,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "HOD registered successfully",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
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

// export async function registerHodController(req, res) {
//   try {
//     const { name, email, password, securityKey } = req.body;

//     if (!name || !email || !password || !securityKey) {
//       return res.status(400).json({ success: false, message: "All fields required" });
//     }

//     if (securityKey !== process.env.HOD_SECRET) {
//       return res.status(403).json({ success: false, message: "Invalid security key" });
//     }

//     const existingUser = await UserModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ success: false, message: "HOD already exists" });
//     }

//     const salt = await bcryptjs.genSalt(10);
//     const hashPassword = await bcryptjs.hash(password, salt);
//     const verifyCode = String(Math.floor(100000 + Math.random() * 900000));

//     const newUser = new UserModel({
//       name,
//       email,
//       password: hashPassword,
//       otp: verifyCode,
//       otpExpires: Date.now() + 10 * 60 * 1000,
//       designation: "HOD",
//     });

//     await newUser.save();

//     // send verification email
//     await sendEmailFun({
//       sendTo: email,
//       subject: "Verify Email",
//       text: "",
//       html: VerificationEmail(name, verifyCode),
//     });

//     const token = jwt.sign({ email: newUser.email, id: newUser._id }, process.env.JSON_WEB_TOKEN_SECRET_KEY);

//     return res.status(200).json({
//       success: true,
//       message: "HOD registered successfully! Please verify your email.",
//       token,
//     });
//   } catch (error) {
//     return res.status(500).json({ success: false, message: error.message });
//   }
// }
export const getAllHods = async (req,res)=>{

  try{

    const hods = await UserModel.find({
      designation:"HOD"
    }).select("-password");

    res.json({
      success:true,
      data:hods
    });

  }
  catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

}
export const deleteHodController = async (req,res)=>{

  try{

    const hodId = req.params.id;

    const hod = await UserModel.findOne({
      _id:hodId,
      designation:"HOD"
    });

    if(!hod){
      return res.status(404).json({
        success:false,
        message:"HOD not found"
      });
    }

    await UserModel.findByIdAndDelete(hodId);

    res.json({
      success:true,
      message:"HOD deleted successfully"
    });

  }
  catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

}