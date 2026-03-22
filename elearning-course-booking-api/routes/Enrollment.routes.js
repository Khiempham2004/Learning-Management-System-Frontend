import express from 'express';
import { cancelEnrollment, enrollCourse, getAllEnrollment, getMyCourse } from '../controllers/Enrollment.controllers.js';

const routesEnroll = express.Router();

// lay course da dky theo User
routesEnroll.post('/', enrollCourse);
routesEnroll.get('/user/:userId', getMyCourse);
routesEnroll.delete('/:id', cancelEnrollment);
routesEnroll.get('/', getAllEnrollment);// admin xem tat ca cac dky course

export default routesEnroll;