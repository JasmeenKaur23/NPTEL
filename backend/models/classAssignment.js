// import mongoose from "mongoose";

// const classAssignmentSchema = new mongoose.Schema({
//   facultyId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },

//   semester: {
//     type: Number,
//     required: true
//   },

//   section: {
//     type: String,
//     required: true
//   },

//   subject: {
//     type: String,
//     required: true
//   },
// subjectCode: {
//   type: String,
//   required: true
// },
//   assignedBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User"
//   }

// }, { timestamps: true });


// // ⭐ IMPORTANT — prevent duplicate assignment
// classAssignmentSchema.index(
//   { semester: 1, section: 1, subject: 1, facultyId: 1 },
//   { unique: true }
// );
// export default mongoose.model("ClassAssignment", classAssignmentSchema);
import mongoose from "mongoose";

const classAssignmentSchema = new mongoose.Schema({
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  semester: {
    type: Number,
    required: true
  },

  // Session wise student 
 session: {
  type: String,
  required: true,
  index: true,

  // Format: YYYY-MM_YYYY-MM
  match: [
    /^[0-9]{4}-(0[1-9]|1[0-2])_[0-9]{4}-(0[1-9]|1[0-2])$/,
    "Session must be in format YYYY-MM_YYYY-MM"
  ],

 validate: {
  validator: function (v) {
    const [start, end] = v.split("_");
    const [startYear, startMonth] = start.split("-").map(Number);
    const [endYear, endMonth]   = end.split("-").map(Number);

    const startTotal = startYear * 12 + startMonth;
    const endTotal   = endYear   * 12 + endMonth;

    const duration = endTotal - startTotal;

    const currentYear = new Date().getFullYear();

    return (
      startYear >= 2000 &&
      startYear <= currentYear + 1 &&
      endTotal > startTotal &&
      duration >= 5 && duration <= 6   // ← accept both common cases
    );
  },
  message: "Session must be a valid 5–6 month semester (e.g. 2025-01_2025-06 or 2025-01_2025-07)"
}
},
  section: {
    type: String,
    required: true
  },

  subject: {
    type: String,
    required: true
  },
  subjectCode: {
    type: String,
    required: true
  },
  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });


// ⭐ IMPORTANT — prevent duplicate assignment
// ⭐ IMPORTANT — prevent duplicate assignment PER SESSION
classAssignmentSchema.index(
  { 
    semester: 1, 
    section: 1, 
    subject: 1, 
    facultyId: 1, 
    session: 1 
  },
  { unique: true }
);

// Optional: force Mongoose to rebuild indexes on startup (safe in dev)
const ClassAssignment = mongoose.model("ClassAssignment", classAssignmentSchema);

ClassAssignment.syncIndexes().then(() => {
  console.log("✅ ClassAssignment indexes updated (session included)");
}).catch(err => {
  console.log("Index sync warning:", err.message);
});

export default ClassAssignment;