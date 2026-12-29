import { basicsDemo } from './basics';
import { Student, Course } from './student';
import { GraduateStudent } from './graduateStudent';

basicsDemo();

console.log('\n--- Student class & array of Student objects ---');
const students: Student[] = [
  new Student(1, 'Aarav Sharma', 'aarav@example.com', 'Computer Science', 88),
  new Student(2, 'Priya Nair', 'priya@example.com', 'Information Technology', 92),
  new Student(3, 'Rohan Verma', 'rohan@example.com', 'Electronics', 67),
  new Student(4, 'Sneha Patel', 'sneha@example.com', 'Computer Science', 95),
  new Student(5, 'Kiran Das', 'kiran@example.com', 'Mechanical', 54),
];
students.forEach(s => console.log(s.displayInfo()));
const average = students.reduce((sum, s) => sum + s.getMarks(), 0) / students.length;
console.log(`Class average: ${average.toFixed(2)} | Passed: ${students.filter(s => s.isPass()).length}/${students.length}`);
console.log('Topper:', students.reduce((a, b) => (a.getMarks() > b.getMarks() ? a : b)).name);

console.log('\n--- Inheritance ---');
const grad = new GraduateStudent(6, 'Meera Iyer', 'meera@example.com', 'Computer Science', 90,
  'Machine Learning for Attendance Systems', 'Dr. Rao');
console.log(grad.displayInfo());
console.log('Is a Student?', grad instanceof Student);

console.log('\n--- Interfaces ---');
const course: Course = { code: 'CS501', title: 'Advanced TypeScript', credits: 4 };
console.log(`Course ${course.code}: ${course.title} (${course.credits} credits)`);
