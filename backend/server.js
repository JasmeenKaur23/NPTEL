import express, { Router } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
// error due to dotenv
import dotenv from "dotenv";
dotenv.config();





import HodRouter from "./routes/hodRoutes.js";
import FacultyRouter from "./routes/facultyRoutes.js";
import connectDB from "./config/connectDB.js";
import router from "./routes/studentRoutes.js";
import Studentrouter from "./routes/studentRoutes.js";
import SuperHodRouter from "./routes/superHodRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  }),
);



console.log("JWT:", process.env.JSON_WEB_TOKEN_SECRET_KEY);




app.get("/", (req, res) => {
  res.json({
    message: "Server is running " + process.env.PORT,
  });
});

app.use("/api/hod", HodRouter);

app.use('/api/faculty',FacultyRouter);
app.use('/api/student',Studentrouter);
app.use("/api/superhod", SuperHodRouter);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(process.env.PORT, () => {

    console.log("Server is running on port", process.env.PORT);
  });
});
