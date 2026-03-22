import CourseModel from "../models/Cousre.models.js";
// import fs from 'fs';
// const CourseData = JSON.parse(
//     fs.readFileSync('./data/CourseData.json', 'utf-8')
// )


export const createCourse = async (req, res) => {
    try {
        const newCourse = new CourseModel(req.body);

        const course = await newCourse.save();

        res.status(201).json({
            message: "Tao khoa hoc thanh cong :",
            data: course
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
}

export const getAllCourses = async (req, res) => {
    try {
        const courses = await CourseModel.find();
        res.status(200).json({
            message: "Lay danh sach khoa hoc thanh cong : ",
            data: courses
        });
    } catch (error) {
        res.status(500).json(error.message);
        console.log(error);
    }
}

export const getCourseById = async (req, res) => {
    try {
        const newCourseById = await CourseModel.findById(req.params.id);
        if (!newCourseById) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.status(200).json({
            message: "Lay khoa hoc thanh cong : ",
            data: newCourseById
        });
    } catch (error) {
        res.status(500).json(error.message);
        console.log(error);
    }
}

export const updateCourse = async (req, res) => {
    try {
        const updatedCourses = await CourseModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedCourses) {
            return res.status(400).json({ message: "Khoa hoc khong ton tai!" })
        };

        res.status(200).json("Cap nhat khoa hoc thanh cong : ", updatedCourses);
    } catch (error) {
        console.log(error);
        res.status(500).json(error.message)
    }
}


export const deleteCourse = async (req, res) => {
    try {
        const deletedCourse = await CourseModel.findByIdAndDelete(req.params.id);
        if (!deleteCourse) {
            return res.status(400).json({ message: "Course not found" })
        }
        res.status(200).json("Course deleted successfully", deletedCourse);
    } catch (error) {
        res.status(500).json(error.message)
    }
}

// export const isAdmin = async (req, res) => {
//     if (req.use.role !== "admin") {
//         return res.status(403).json({ message: "Khong co quyen truy cap!" })
//     }
//     next();
// }
