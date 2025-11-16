import express from "express";
import multer from "multer";
import uploadRouter from "./routers/uploadRouter.js";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import authRouter from "./routers/auth.js";
import fetchRouter from "./routers/fetch.js";
const app = express();
const port = 8001;

const upload = multer({ dest: "uploads/" });
const mongoURL = "mongodb://localhost:27017/Hackathon";

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));


mongoose
  .connect(mongoURL)
  .then(() => console.log("Database Connected."))
  .catch((err) => console.log("Error : ", err));

app.use("/upload", uploadRouter);
app.use("/login", authRouter);
app.use("/fetchData" , fetchRouter)

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
