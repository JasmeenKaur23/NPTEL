import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    semester: {
      type: Number,
      required: true,
    },

    subjectName: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    subjectCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
  session: {
      type: String,
      required: true,
      index: true,
      match: [
        /^[0-9]{4}-(0[1-9]|1[0-2])_[0-9]{4}-(0[1-9]|1[0-2])$/,
        "Session must be in format YYYY-MM_YYYY-MM"
      ],
    },
   
    createdByID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    createdByName: {
      type: String,
    },
  },
  { timestamps: true },
);

// prevent duplicate subjects
subjectSchema.index({ semester: 1, subjectCode: 1 }, { unique: true });

const subjectModel = mongoose.model("Subject", subjectSchema);

export default subjectModel;
