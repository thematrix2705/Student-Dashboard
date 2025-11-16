import mongoose from "mongoose";
const ExamResultSchema = new mongoose.Schema({
  BR_NAME: String,               
  map_number: String,            
  examnumber: String,            
  Name: String,                  
  SPI: Number,                   
  CPI: Number,                   
  CGPA: Number,    
  SEM :Number ,
  curbackl: Number,              
  totbackl: Number,              
  RESULT: String,                
  category: String               
});

const GTUResult = mongoose.model('ExamResult', ExamResultSchema);

export default GTUResult;