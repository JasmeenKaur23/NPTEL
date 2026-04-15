import Students from "../models/Students.js";
import Faculty from "../models/Users.js";
import ClassAssignment from "../models/classAssignment.js";
import subjectModel from "../models/subjectModel.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalFaculties = await Faculty.countDocuments();

        const totalClasses = await ClassAssignment.countDocuments();

        const totalSubjects = await subjectModel.countDocuments();

        const lockedResults = await Students.countDocuments();

        res.status(200).json({
            success: true,
            data: {
                totalFaculties,
                totalClasses,
                totalSubjects,
                lockedResults
            }
        });

    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: "Error fetching dashboard data",
        })
    }
}