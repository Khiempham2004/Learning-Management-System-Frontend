import express from "express";
import { register, login } from "../controllers/Auth.controllers.js";
import verifytoken from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const routesUser = express.Router();

routesUser.post("/register", register);
routesUser.post("/login", login);

routesUser.get("/admin", verifytoken, isAdmin, (req, res) => {
    res.json({
        message: "Chào mừng đến với Admin Dashboard!"
    })
});

routesUser.get("/student", verifytoken, (req, res) => {
    res.json({
        message: "Chào mừng bạn đến với Student Dashboard"
    })
})
export default routesUser;