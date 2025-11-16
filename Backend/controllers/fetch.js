import Students from "../model/Student.js";
export async function handleFetch(req, res) {
    const { enrollNo } = req.body;
    
    const studentData = await Students.findOne({
        enrollmentNumber : enrollNo ,
    })
    console.log("Stuent data : " , studentData);
    
    if (studentData) {
        console.log( "studentdata" ,  studentData);
        
        return res.status(200).json({ message: "Data found.", data: studentData });
    }
    else {
        console.log("Did not any data.")
    }
}

export async function handleGetStudentData(req , res) {
    const studentData = await Students.find({});
    if (studentData) {
        return res.status(200).json({ message: "Data found.", data: studentData });
    }
}