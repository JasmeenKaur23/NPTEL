import mongoose from "mongoose";


const subjectTemplateSchema = new mongoose.Schema({
  subjectName: String,
  subjectCode: String,
  uploadedBy: String,
}, { timestamps: true });

const subjectTemplateModel  = mongoose.model("SubjectTemplate", subjectTemplateSchema);

export default subjectTemplateModel;