import mongoose from "mongoose";
import User from "../model/user.js";
import generator from "generate-password";
import nodemailer from "nodemailer";
import Announcement from "../model/Announcement.js";
import GTUResult from "../model/GTUResult.js";
const DynamicSchema = new mongoose.Schema({}, { strict: false });

const ExcelData = mongoose.model("Student", DynamicSchema);

export async function handleStudentUpload(req, res) {
  try {
    await ExcelData.insertMany(req.body);
    profileGenerator(req.body);
    res.status(200).json({ message: "✅ Data inserted successfully" });
  } catch (error) {
    res.status(500).json({ message: "❌ Insert failed", error });
  }
}

export async function handleStudentGet(req, res) {}


async function profileGenerator(file) {
  for (const data of file) {
    console.log("FULL DATA OBJECT:", JSON.stringify(data, null, 2));
    
    const email = data["email"] || data["Email"] || data.email; 
    console.log("Resolved Email:", email);
  
    if (!email) {
      console.error(`Skipping ${data.enrollmentNumber}, Email is missing!`);
      continue;
    }
  
    const password = generator.generate({ length: 10, numbers: true });
  
    const user = new User({
      username: data.enrollmentNumber,
      password,
    });
  
    await user.save().catch((err) => console.error("Error saving user:", err));
  
    const mailOptions = {
      from: `"Admin" <pdhaval2705@gmail.com>`,
      to: email,
      subject: "Your Student Account Details",
      text: `Hello ${data.firstName} ${data.lastName},\n\nYour account has been created.\n\nUsername: ${data.enrollmentNumber}\nPassword: ${password}\n\nPlease change your password after logging in.\n\nBest regards,\nYour Team`,
    };
  
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: `pdhaval2705@gmail.com`,
        pass: `nhfd bbxr qbak wqsj`,
      },
    });
  
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log(`❌ Error sending to ${email} :`, error);
      } else {
        console.log(`✅ Email sent to ${email}:`, info.response);
      }
    });
  }
}

export async function handleAttendence(req , res) {
  
}

// const ExamResultModel = mongoose.model("ExamResult", DynamicSchema);

export async function handleExamResult(req ,res) {
  try {
    await GTUResult.insertMany(req.body);
    res.status(200).json({ message: "✅ Data inserted successfully" });
  } catch (error) {
    res.status(500).json({ message: "❌ Insert failed", error });
  }
}

export async function handleAnnoucements(req ,res) {
  const { message } = req.body;
  console.log("got the req.");
  console.log("message: " , message);
  
  
  const newAnnounce = new Announcement({ Announcement : message });
  if(await newAnnounce.save())
  res.status(200).json({ message: 'Announcement created successfully' });

}

export async function handleGetResult(req , res) {
  const { enrollmentNumber } = req.body;
  const result = await GTUResult.findOne({ enrollmentNumber: enrollmentNumber });
  if (result) {
    return res.status(200).json({ result: result });
  }
}