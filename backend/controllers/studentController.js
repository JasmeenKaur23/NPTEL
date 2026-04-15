import Students from "../models/Students.js";

// Add Student....
export async function addStudent(req, res) {
    try {
        const { rollNo, name, subject, semester, section } = req.body;

        if (!rollNo || !name || !subject || !semester || !section) {
            return res.json({
                success: false,
                message: "RollNo, Name, Subject, Semester all fields are required"
            });
        }

        const exist = await Students.findOne({ rollNo, subject });

        if (exist) {
            return res.json({
                success: true,
                message: "Student already exists"
            });
        }

        const student = await Students.create({
            rollNo,
            name,
            subject,
            semester,
            section,
            facultyId: req.userId    //from token  
        });

        res.json({
            success: true,
            message: 'Student Added Successfully...',
            data: student
        })
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

// Update Status
export async function updateStatus(req, res) {
    const { isEnrolled, isRegistered } = req.body;

    const student = await Students.findOneAndUpdate(
        { rollNo: req.params.rollNo },
        { isEnrolled, isRegistered },
        { new: true }
    );

    res.json({
        success: true,
        message: "Status Updated Successfully...",
        data: student
    });
}

// Uploaded marks of student..
export async function uploadMarks(req, res) {
    try {
        const { nptelInternal = 0, nptelExternal = 0, externalAbsent = false } = req.body;

        const student = await Students.findOne({ rollNo: req.params.rollNo });

        if (!student) {
            return res.json({
                success: false,
                message: 'Student not found'
            });
        }

        if (student.isLocked) {
            return res.json({
                success: false,
                message: 'Marks are locked'
            });
        }

        const collegeInternal = (nptelInternal / 25) * 40;
        const collegeExternal = (nptelExternal / 75) * 60;

        let total = collegeExternal + collegeInternal;

        let resultStatus = "FAIL";

        if (externalAbsent) {
            resultStatus = "FAIL"
        }

        else if (total >= 40) {
            resultStatus = "PASS";
        }
// Uploaded details of estudent....
        student.nptelInternal = nptelInternal;
        student.nptelExternal = nptelExternal;
        student.collegeInternal = collegeInternal;
        student.collegeExternal = collegeExternal;
        student.total = total;
        student.resultStatus = resultStatus;

        await student.save();

        res.json({
            success:true,
            message:'Marks Uploaded',
            data:student
        });

    }
    catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
}