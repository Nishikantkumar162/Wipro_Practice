# Screenshots — Expected Outcomes

Captured by actually running the applications (production builds served locally,
headless Chromium, 1280×800). The capstone and Angular apps are shown in their
clearly-labelled Demo/fallback mode because the Spring Boot backend was not
running during capture; with the backend up, the same screens show live data
and the banner disappears.

## Capstone — Student Management System

| Screen | Expected outcome |
|---|---|
| [01 Login](01-capstone-login.svg) | Sign-in form, demo accounts listed, “Continue in Demo Mode” option |
| [02 Dashboard](02-capstone-dashboard.svg) | Welcome + stat cards (students, faculty, courses, enrollments, departments, notifications) |
| [03 Students](03-capstone-students.svg) | Student table (roll no, name, email, dept, sem, phone) with search, Add/Edit/Delete |
| [04 Courses](04-capstone-courses.svg) | Course list with enrollment actions |
| [05 Attendance](05-capstone-attendance.svg) | Mark attendance + attendance percentage summary |
| [06 Results](06-capstone-results.svg) | Internal/external marks, computed total & grade, student report |
| [07 Notifications](07-capstone-notifications.svg) | Kafka student-registration event notifications |

## React Lab

| Screen | Expected outcome |
|---|---|
| [08 Home](08-react-lab-home.svg) | Welcome component, Header/Footer, navigation |
| [09 Students](09-react-lab-students.svg) | StudentList with reusable StudentCard components |
| [10 Exercises](10-react-lab-exercises.svg) | Counter, marks calculator, search, refs, lifecycle, HOC/render-props demos |
| [11 Register](11-react-lab-register.svg) | Controlled + uncontrolled registration forms with validation |
| [12 Backend CRUD](12-react-lab-backend.svg) | API integration page with loading/error states and labelled local demo fallback |

## Angular Lab

| Screen | Expected outcome |
|---|---|
| [13 Home](13-angular-home.svg) | Header/Footer/Home components, routing links |
| [14 Students](14-angular-students.svg) | Student list with department filtering, directives and pipes |
| [15 Material Dashboard](15-angular-dashboard.svg) | MatToolbar/MatSidenav/MatTable with paginator, sort, filter, CRUD actions |
| [16 Add Student](16-angular-add-student.svg) | Template-driven + reactive forms with validation messages |

See [`../TEST-RESULTS.md`](../TEST-RESULTS.md) for the test-case results that
go with these screenshots.
