import EnrollmentModel from "../models/Enrollment.models.js";
import CourseModel from "../models/Cousre.models.js";

//dky course
export const enrollCourse = async (req, res) => {
    try {
        const { userId, courseId } = req.body;
        const existing = await EnrollmentModel.findOne({ userId, courseId });
        if (existing) {
            return res.status(201).json({ message: 'Ban da dang ky course nay roi' })
        }

        const enrollment = await EnrollmentModel.create({ userId, courseId });

        res.status(201).json({
            message: "Dang ky thanh cong",
            enrollment,
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
        console.log(error);
    }
}

// lay course cua User
export const getMyCourse = async (req, res) => {
    try {
        const { userId } = req.params;

        const enrollments = await EnrollmentModel.find({ userId }).populate("courseId");

        res.json("Enrollment => ", enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message })
        console.log(error);
    }
}

//Huy register
export const cancelEnrollment = async (req, res) => {
    try {
        const { id } = req.params;
        const resEnroll = await EnrollmentModel.getByIdAndDelete(id);
        res.json({ message: 'Huy dang ky thanh cong' }, resEnroll);
    } catch (error) {
        res.status(500).json({ message: error.message })
        console.log(error);
    }
}

//Admin xem all
export const getAllEnrollment = async (req, res) => {
    try {
        const enrollments = await EnrollmentModel.find().populate("userId", " name email").populate("courseId", "title");
        res.json("EnrollmentModel", enrollments);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}