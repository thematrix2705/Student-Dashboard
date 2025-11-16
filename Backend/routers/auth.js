import express from "express";
import { handleLogin } from "../controllers/auth.js";
const authRouter = express.Router();

authRouter.post("/", handleLogin);

export default authRouter;