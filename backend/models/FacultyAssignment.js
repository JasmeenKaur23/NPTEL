const facultyAssignmentSchema = new mongoose.Schema({
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true
  },

  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  facultyName: String,

  semester: Number,

  section: {
    type: String,
    enum: ["A","B","C"]
  },

  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

},{timestamps:true});

const FacultyModel = mongoose.model("Faculty", subjectSchema);

export default FacultyModel;
