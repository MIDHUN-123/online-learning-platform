const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('../model/courseSchema');

async function checkCourses() {
    try {
        await mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/learning_platform');
        const courses = await Course.find();
        console.log(JSON.stringify(courses, null, 2));
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

checkCourses();
