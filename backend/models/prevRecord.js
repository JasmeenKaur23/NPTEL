// import mongoose from mongoose

// const studentMarksSchema = new mongoose.Schema({
//     academicYear: {
//         type: String,
//         required: true
//     },

//     facultyId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'User',
//         required: true
//     },

//     facultyName: String,

//     classId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'classAssignment',

//     },

//     studentId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Students'
//     },
//     nptelInternal: Number,
//     nptelExternal: Number,
//     collegeExternalManual: Number,

//     externalAbsent: {
//         type: Boolean,
//         default: false
//     }

// }, { timestamps: true });

// export default mongoose.model("StudentMarks", studentMarksSchema);
import mongoose from "mongoose";
const marksHistorySchema = new mongoose.Schema({
  rollNo: {
    type: String,
    required: true
  },

  name: String,

  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },

  subject: String,

  session: {
    type: String,
    required: true,
    index: true
  },

  semester: Number,
  section: String,

  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "classAssignment",
    index: true
  },

  nptelInternal: Number,
  nptelExternal: Number,

  collegeInternal: Number,
  collegeExternal: Number,

  total: Number,

  resultStatus: String,

  isCertified: Boolean,

  // Optional (future-proof)
  passInternal: Number,
  passExternal: Number

}, { timestamps: true });

// 🔥 Prevent duplicate entries
marksHistorySchema.index(
  { rollNo: 1, subject: 1, session: 1 },
  { unique: true }
);

export default mongoose.model("MarksHistory", marksHistorySchema);




// const marksHistorySchema = new mongoose.Schema({

//   rollNo: String,
//   name:String,

//   facultyId:{
//     type:mongoose.Schema.Types.ObjectId,
//     ref:"User",
//     required:true
//   },

//   subject:String,

//   session:String,

//   nptelInternal:Number,
//   nptelExternal:Number,

//   collegeInternal:Number,
//   collegeExternal:Number,

//   total:Number,

//   resultStatus:String,

//   isCertified: Boolean,
// classId: {
//   type: mongoose.Schema.Types.ObjectId,
//   ref: "classAssignment"
// }
// }, { timestamps: true });

// export default mongoose.model("MarksHistory", marksHistorySchema);