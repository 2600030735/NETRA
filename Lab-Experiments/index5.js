// (a) Array of objects
const enrollments = [
  { studentName: "Arun",  rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS",   department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python",     department: "IT",  status: "Enrolled" },
  { studentName: "Ravi",  rollNumber: "105", courseName: "Python",     department: "IT",  status: "Enrolled" }
];

const departmentSelect = document.getElementById("department");
const courseSelect = document.getElementById("course");

// (b) filter(): students of a department
const filterByDepartment = (dept) =>
  enrollments.filter((e) => e.department === dept);

// (b) map(): names of students in a course
const namesByCourse = (course) =>
  enrollments
    .filter((e) => e.courseName === course)
    .map((e) => e.studentName);

// (b) reduce(): count students with status "Enrolled" in a course
const countEnrolled = (course) =>
  enrollments.reduce(
    (count, e) =>
      e.courseName === course && e.status === "Enrolled" ? count + 1 : count,
    0
  );

// Fill a dropdown with options
function fillDropdown(select, values) {
  select.innerHTML = values
    .map((v) => `<option value="${v}">${v}</option>`)
    .join("");
}

// Show only the courses of the selected department
function loadCourses() {
  const courses = filterByDepartment(departmentSelect.value).map((e) => e.courseName);
  fillDropdown(courseSelect, [...new Set(courses)]);
}

// (c) Dynamic output
function display() {
  const dept = departmentSelect.value;
  const course = courseSelect.value;
  const students = filterByDepartment(dept);

  document.getElementById("records").innerHTML = students
    .map((s) => `<tr>
      <td>${s.studentName}</td>
      <td>${s.rollNumber}</td>
      <td>${s.courseName}</td>
      <td>${s.department}</td>
      <td>${s.status}</td>
    </tr>`)
    .join("");

  document.getElementById("selectedDept").textContent = dept;
  document.getElementById("studentNames").textContent =
    students.map((s) => s.studentName).join(", ");
  document.querySelectorAll(".courseLabel").forEach((el) => (el.textContent = course));
  document.getElementById("courseStudents").textContent = namesByCourse(course).join(", ");
  document.getElementById("total").textContent = countEnrolled(course);
}

departmentSelect.addEventListener("change", () => {
  loadCourses();
  display();
});
courseSelect.addEventListener("change", display);

fillDropdown(departmentSelect, [...new Set(enrollments.map((e) => e.department))]);
loadCourses();
display();