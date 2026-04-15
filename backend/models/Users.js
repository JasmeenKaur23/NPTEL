// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Name is required"],
//       trim: true,
//       minlength: [2, "Name must be at least 2 characters long"],
//     },
//     email: {
//       type: String,
//       required: [true, "Email is required"],
//       unique: true,
//       lowercase: true,
//       trim: true,
//       match: [
//         /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
//         "Please fill a valid email address",
//       ],
//     },
//     password: {
//       type: String,
//       // required: [true, "Password is required"],
//       // minlength: [6, "Password must be at least 6 characters long"],
//     },
//     avatar: {
//       type: String,
//       default: "",
//     },
//     mobile: {
//       type: Number,
//       default: null,
//     },
//     verify_email: {
//       type: Boolean,
//       default: false,
//     },
//     access_token: {
//       type: String,
//       default: "",
//     },
//     refresh_token: {
//       type: String,
//       default: "",
//     },
//     last_login_date: {
//       type: Date,
//       default: null,
//     },
//     status: {
//       type: String,
//       enum: ["Active", "Inactive", "Suspended"],
//       default: "Active",
//     },

//     otp: {
//       type: String,
//     },
//     otpExpires: {
//       type: Date,
//     },

//     role: {
//       type: String,
//       enum: ["HOD", "Faculty"],
//       default: "Faculty",
//     },
//     isVerified: {
//       type: Boolean,
//       default: false,
//     },
//     signUpWithGoogle: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   {
//     timestamps: true, // adds createdAt & updatedAt
//   },
// );

// const UserModel = mongoose.model("User", userSchema);

// export default UserModel;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters long"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },
    password: {
      type: String,
      // required: [true, "Password is required"],
      // minlength: [6, "Password must be at least 6 characters long"],
    },
    avatar: {
      type: String,
      default: "",
    },
    mobile: {
      type: Number,
      default: null,
    },
    verify_email: {
      type: Boolean,
      default: false,
    },
    access_token: {
      type: String,
      default: "",
    },
    refresh_token: {
      type: String,
      default: "",
    },
    last_login_date: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Suspended"],
      default: "Active",
    },

    otp: {
      type: String,
    },
    otpExpires: {
      type: Date,
    },

    // role: {
    //   type: String,
    //   enum: ["HOD", "Faculty"],
    //   default: "Faculty",
    // },

    systemRole: {
      type: String,
      enum: ["SUPER_ADMIN", "USER"],
      default: "USER",
    },

    // Add on
    designation: {
      type: String,
      enum: ["SUPER_HOD", "HOD", "FACULTY"],
      default: "FACULTY",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
    signUpWithGoogle: {
      type: Boolean,
      default: false,
    },
 isFirstLogin :{
      type:Boolean,
      default:true
    },
    // ================= PERMISSIONS =================
    permissions: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  },
);

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
