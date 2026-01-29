import { courses } from "./info.js";
console.log("Courses Data:", courses);

//get all published courses
const publishedCourses = courses.filter(course => course.published);
publishedCourses.forEach(course =>
  console.log("Published Course:", course.title)
);

//Sort courses by price (high → low)
const sortedCourses = [...courses].sort((a, b) => b.price - a.price);
console.log("Sorted Courses by Price (High to Low):", sortedCourses);


//Extract { title, price } only
const courseDetails = courses.map(({ title, price }) => ({ title, price }));
console.log("Course Details:", courseDetails);


//Calculate total value of published courses
const totalValue = courses
  .filter(course => course.published)
console.log("Total Value of Published Courses:", totalValue);

//Add a new course immutably
const newCourse = {
  id: 4,
  title: "MernStack",
  price: 18000,
  published: true
};
const updatedCourses = [...courses, newCourse];
console.log("Updated Courses:", updatedCourses);