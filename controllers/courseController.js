const Course = require('../model/courseSchema');
const Category=require('../model/categorySchema');
const loadCoursePage = async (req, res) => {
try {

// get data
const courses = await Course.find();
const offer = await Category.findOne({
    name: 'Courses',
    isActive: true
});

const isOfferActive = offer && offer.offerPercentage > 0;

// apply offer safely
const updatedCourses = courses.map(course => {

let price = Number(course.price);
let finalPrice = price;

if (isOfferActive) {

let discount = Number(offer.offerPercentage);

finalPrice = price - (price * discount / 100);
}

return {
...course._doc,
finalPrice
};
});

// render page
res.render('User/courses', {
courses: updatedCourses,
offer: isOfferActive ? offer : null
});

} catch (err) {
console.log(err);
res.status(500).send("Error loading courses");
}
};

module.exports = {
loadCoursePage
};