import express from "express";
import { handleFetch , handleGetStudentData } from "../controllers/fetch.js";
const fetchRouter = express.Router();

fetchRouter.post("/", handleFetch);
fetchRouter.get("/",handleGetStudentData)

export default fetchRouter