-- Optional sample data (run after the services have created the tables, or after schema.sql).
-- NOTE: auth users are NOT seeded here - auth-service seeds admin/faculty/student on
-- startup with BCrypt-encoded passwords. IDs below assume empty tables.

INSERT INTO student_db.students (roll_number, name, email, department, semester, phone, address) VALUES
  ('CS101', 'Asha Rao',    'asha@sms.local',  'CSE',  5, '9876543210', 'Hyderabad'),
  ('CS102', 'Rahul Verma', 'rahul@sms.local', 'CSE',  5, '9876543211', 'Delhi'),
  ('EC201', 'Priya Nair',  'priya@sms.local', 'ECE',  3, '9876543212', 'Kochi'),
  ('ME301', 'Arjun Singh', 'arjun@sms.local', 'MECH', 7, '9876543213', 'Jaipur');

INSERT INTO faculty_db.faculty (name, email, department, designation, subject) VALUES
  ('Dr. Meena Iyer',    'meena@sms.local',  'CSE', 'Professor',           'Data Structures'),
  ('Prof. Rajesh Gupta','rajesh@sms.local', 'CSE', 'Associate Professor', 'DBMS'),
  ('Dr. Sara Thomas',   'sara@sms.local',   'ECE', 'Assistant Professor', 'Signals');

INSERT INTO course_db.courses (code, title, department, credits, semester, faculty_id) VALUES
  ('CS501', 'Data Structures',             'CSE', 4, 5, 1),
  ('CS502', 'Database Management Systems', 'CSE', 4, 5, 2),
  ('EC301', 'Signals and Systems',         'ECE', 4, 3, 3);

INSERT INTO course_db.enrollments (student_id, course_id, enrolled_on, status) VALUES
  (1, 1, CURDATE(), 'ENROLLED'),
  (1, 2, CURDATE(), 'ENROLLED'),
  (2, 1, CURDATE(), 'ENROLLED'),
  (3, 3, CURDATE(), 'ENROLLED');

INSERT INTO attendance_db.attendance_records (student_id, course_id, attendance_date, status) VALUES
  (1, 1, CURDATE() - INTERVAL 2 DAY, 'PRESENT'),
  (1, 1, CURDATE() - INTERVAL 1 DAY, 'PRESENT'),
  (1, 1, CURDATE(),                  'ABSENT'),
  (1, 2, CURDATE() - INTERVAL 1 DAY, 'PRESENT'),
  (1, 2, CURDATE(),                  'PRESENT');

INSERT INTO result_db.results (student_id, course_id, semester, internal_marks, external_marks, total_marks, grade) VALUES
  (1, 1, 5, 36, 54, 90, 'A+'),
  (1, 2, 5, 33, 48, 81, 'A'),
  (2, 1, 5, 28, 41, 69, 'C');
