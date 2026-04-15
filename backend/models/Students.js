
// import mongoose from "mongoose";

// const studentSchema = new mongoose.Schema(
//   {
//     rollNo: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     // ======================
//     // 🔥 RELATIONSHIP FIELD (VERY IMPORTANT)
//     // ======================

//     classId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "classAssignment",
//       required: true,
//       index: true,
//     },

//     facultyId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       index: true,
//     },

//     semester: {
//       type: Number,
//       required: true,
//     },

//     section: {
//       type: String,
//       required: true,
//     },

//     subject: {
//       type: String,
//       required: true,
//     },

//     // ======================
//     // ENROLLMENT STATUS
//     // ======================

//     isEnrolled: {
//       type: Boolean,
//       default: true,
//     },

//     isRegistered: {
//       type: Boolean,
//       default: true,
//     },

//     isCertified: {
//       type: Boolean,
//       default: false,
//     },

//     // ======================
//     // NPTEL MARKS
//     // ======================

//     nptelInternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 25,
//     },
// marksEntered: {
//   type: Boolean,
//   default: false
// },
//     nptelExternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 75,
//     },

//     nptelExternalAbsent: {
//       type: Boolean,
//       default: false
//     },

//     // ======================
//     // COLLEGE CONVERSION
//     // ======================

//     collegeInternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 40,
//     },

//     collegeExternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 60,
//     },

//     collegeExternalAbsent: {
//       type: Boolean,
//       default: false
//     },

//     total: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 100,
//     },

//     // ======================
//     // PASS CRITERIA
//     // ======================

//     minExternalPass: {
//       type: Number,
//       default: 24,
//     },

//     minTotalPass: {
//       type: Number,
//       default: 40,
//     },

//     // ======================
//     // RESULT STATUS
//     // ======================

//     resultStatus: {
//       type: String,
//       enum: ["PASS", "FAIL", "ABSENT"],
//       default: "FAIL",
//     },

//     // ======================
//     // LOCK SYSTEM
//     // ======================
// marksLocked: {
//   type: Boolean,
//   default: false
// },

// resultLocked: {
//   type: Boolean,
//   default: false
// },
//     isLocked: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   { timestamps: true },
// );

// // prevent duplicate student in SAME CLASS
// studentSchema.index({ rollNo: 1, classId: 1 }, { unique: true });

// export default mongoose.model("Students", studentSchema);
// import mongoose from "mongoose";

// const studentSchema = new mongoose.Schema(
//   {
//     rollNo: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     // ======================
//     // 🔥 RELATIONSHIP FIELD (VERY IMPORTANT)
//     // ======================

//     classId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "classAssignment",
//       required: true,
//       index: true,
//     },

//     facultyId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       index: true,
//     },

//     semester: {
//       type: Number,
//       required: true,
//     },

//     section: {
//       type: String,
//       required: true,
//     },

//     subject: {
//       type: String,
//       required: true,
//     },

//     // ======================
//     // ENROLLMENT STATUS
//     // ======================

//     isEnrolled: {
//       type: Boolean,
//       default: false,
//     },

//     isRegistered: {
//       type: Boolean,
//       default: false,
//     },

//     isCertified: {
//       type: Boolean,
//       default: false,
//     },

//     // ======================
//     // NPTEL MARKS
//     // ======================

//     nptelInternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 25,
//     },

//     nptelExternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 75,
//     },

//     externalAbsent: {
//       type: Boolean,
//       default: false,
//     },

//     // ======================
//     // COLLEGE CONVERSION
//     // ======================

//     collegeInternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 40,
//     },

//     collegeExternal: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 60,
//     },

//     total: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 100,
//     },

//     // ======================
//     // PASS CRITERIA
//     // ======================

//     minExternalPass: {
//       type: Number,
//       default: 24,
//     },

//     minTotalPass: {
//       type: Number,
//       default: 40,
//     },

//     // ======================
//     // RESULT STATUS
//     // ======================

//     resultStatus: {
//       type: String,
//       enum: ["PASS", "FAIL", "ABSENT"],
//       default: "FAIL",
//     },

//     // ======================
//     // LOCK SYSTEM
//     // ======================

//     isLocked: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   { timestamps: true },
// );

// // prevent duplicate student in SAME CLASS
// studentSchema.index({ rollNo: 1, classId: 1 }, { unique: true });

// export default mongoose.model("Students", studentSchema);
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ======================
    // 🔥 RELATIONSHIP FIELD (VERY IMPORTANT)
    // ======================

    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "classAssignment",
      required: true,
      index: true,
    },

    facultyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
nptelInternalRaw: {
      type: Number,
      default: 0
    },
    nptelExternalRaw: {
      type: Number,
      default: 0
    },
    collegeExternalRaw: {
      type: Number,
      default: 0
    },
    semester: {
      type: Number,
      required: true,
    },

    section: {
      type: String,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    // Session wise student 
    session: {
      type: String,
      required: true,
      index: true,

      // ✅ Format validation: 2022-26
    match: [
    /^[0-9]{4}-(0[1-9]|1[0-2])_[0-9]{4}-(0[1-9]|1[0-2])$/,
    "Session must be in format YYYY-MM_YYYY-MM"
  ],
      // ✅ Logical validation
    session: {
  type: String,
  required: true,
  index: true,

  match: [
    /^[0-9]{4}-(0[1-9]|1[0-2])_[0-9]{4}-(0[1-9]|1[0-2])$/,
    "Session must be in format YYYY-MM_YYYY-MM"
  ],

  validate: {
    validator: function (v) {
      const [start, end] = v.split("_");

      const [startYear, startMonth] = start.split("-").map(Number);
      const [endYear, endMonth] = end.split("-").map(Number);

      const startTotal = startYear * 12 + startMonth;
      const endTotal = endYear * 12 + endMonth;

      const duration = endTotal - startTotal;
      const currentYear = new Date().getFullYear();

      return (
        startYear >= 2000 &&
        startYear <= currentYear + 1 &&
        endTotal > startTotal &&
        duration >= 5 &&
        duration <= 6
      );
    },
    message: "Invalid session year"
  }
}
    },


    // ======================
    // ENROLLMENT STATUS
    // ======================

    isEnrolled: {
      type: Boolean,
      default: true,
    },

    isRegistered: {
      type: Boolean,
      default: true,
    },

    isCertified: {
      type: Boolean,
      default: false,
    },

    // ======================
    // NPTEL MARKS
    // ======================

    nptelInternal: {
      type: Number,
      default: 0,
      min: 0,
      max: 25,
    },

    nptelExternal: {
      type: Number,
      default: 0,
      min: 0,
      max: 75,
    },

    nptelExternalAbsent: {
      type: Boolean,
      default: false
    },

    // ======================
    // COLLEGE CONVERSION
    // ======================

    collegeInternal: {
      type: Number,
      default: 0,
      min: 0,
      max: 40,
    },

    collegeExternal: {
      type: Number,
      default: 0,
      min: 0,
      max: 60,
    },

    collegeExternalAbsent: {
      type: Boolean,
      default: false
    },

    total: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // ======================
    // PASS CRITERIA
    // ======================

    minExternalPass: {
      type: Number,
      default: 24,
    },

    minTotalPass: {
      type: Number,
      default: 40,
    },

    // ======================
    // RESULT STATUS
    // ======================

    resultStatus: {
      type: String,
      enum: ["PASS", "FAIL", "ABSENT"],
      default: "FAIL",
    },

    // ======================
    // LOCK SYSTEM
    // ======================

   isLocked: { type: Boolean, default: false },        // row lock
isResultLocked: { type: Boolean, default: false },  // final lock
  },
  { timestamps: true },
);

// prevent duplicate student in SAME CLASS
studentSchema.index({ rollNo: 1, classId: 1 }, { unique: true });

export default mongoose.model("Students", studentSchema);
