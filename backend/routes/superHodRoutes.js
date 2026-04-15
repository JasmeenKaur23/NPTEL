import { Router } from "express";
import auth from "../middlewares/auth.js";
import authorizeRole from "../middlewares/authorizeRole.js";

import {
  registerSuperHodController,
  
  getAllHods,
  deleteHodController,
  registerHodController
} from "../controllers/superHodController.js";

const SuperHodRouter = Router();

SuperHodRouter.post("/register", registerSuperHodController);

SuperHodRouter.post(
  "/create-hod",
  auth,
  authorizeRole({
    allowedDesignations: ["SUPER_HOD"]
  }),
  registerHodController
);

SuperHodRouter.get(
  "/all-hods",
  auth,
  authorizeRole({
    allowedDesignations: ["SUPER_HOD"]
  }),
  getAllHods
);

SuperHodRouter.delete(
  "/hod/delete/:id",
  auth,
  authorizeRole({
    allowedDesignations: ["SUPER_HOD"]
  }),
  deleteHodController
);

export default SuperHodRouter;