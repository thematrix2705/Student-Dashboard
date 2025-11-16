import express from "express";
import { handleStudentUpload , handleStudentGet , handleAttendence , handleExamResult , handleAnnoucements , handleGetResult } from "../controllers/upload.js";


const uploadRouter = express.Router();

uploadRouter.get("/", handleStudentGet);
uploadRouter.post("/", handleStudentUpload);
uploadRouter.post("/attendence", handleAttendence);
uploadRouter.post("/examresult", handleExamResult);
uploadRouter.post("/announcement", handleAnnoucements)
uploadRouter.get("/examresult", handleGetResult);

export default uploadRouter;
