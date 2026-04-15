import { Router } from "express";
import auth from "../middlewares/auth.js";
import {
  addStudent,
  updateStatus,
  uploadMarks,
} from "../controllers/studentController.js";

const Studentrouter = Router();

Studentrouter.post("/add", auth, addStudent);
Studentrouter.put("/status/:rollNo", auth, updateStatus);
Studentrouter.put("/marks/:rollNo", auth, uploadMarks);
export default Studentrouter;
