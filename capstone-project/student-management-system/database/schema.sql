-- Student Management System - database schema (MySQL 8)
-- One schema per microservice (database-per-service pattern).
-- JPA/Hibernate also creates/updates these tables on startup (ddl-auto: update);
-- this script documents the design and can pre-create everything.

CREATE DATABASE IF NOT EXISTS auth_db;
CREATE DATABASE IF NOT EXISTS student_db;
CREATE DATABASE IF NOT EXISTS faculty_db;
CREATE DATABASE IF NOT EXISTS course_db;
CREATE DATABASE IF NOT EXISTS attendance_db;
CREATE DATABASE IF NOT EXISTS result_db;
CREATE DATABASE IF NOT EXISTS notification_db;

CREATE TABLE IF NOT EXISTS auth_db.users (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,          -- BCrypt hash, never plain text
    role     VARCHAR(20)  NOT NULL           -- ADMIN | FACULTY | STUDENT
);

CREATE TABLE IF NOT EXISTS student_db.students (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_number VARCHAR(255) NOT NULL UNIQUE,
    name        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    department  VARCHAR(255) NOT NULL,
    semester    INT          NOT NULL,
    phone       VARCHAR(20),
    address     VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS faculty_db.faculty (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    department  VARCHAR(255) NOT NULL,
    designation VARCHAR(255) NOT NULL,
    subject     VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS course_db.courses (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    code        VARCHAR(255) NOT NULL UNIQUE,
    title       VARCHAR(255) NOT NULL,
    department  VARCHAR(255) NOT NULL,
    credits     INT          NOT NULL,
    semester    INT          NOT NULL,
    faculty_id  BIGINT                        -- references faculty_db.faculty(id), cross-service
);

CREATE TABLE IF NOT EXISTS course_db.enrollments (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id  BIGINT      NOT NULL,         -- references student_db.students(id), cross-service
    course_id   BIGINT      NOT NULL,
    enrolled_on DATE        NOT NULL,
    status      VARCHAR(20) NOT NULL,         -- ENROLLED | DROPPED
    CONSTRAINT uq_enrollment_student_course UNIQUE (student_id, course_id)
);

CREATE TABLE IF NOT EXISTS attendance_db.attendance_records (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id      BIGINT      NOT NULL,
    course_id       BIGINT      NOT NULL,
    attendance_date DATE        NOT NULL,
    status          VARCHAR(10) NOT NULL      -- PRESENT | ABSENT
);

CREATE TABLE IF NOT EXISTS result_db.results (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id     BIGINT      NOT NULL,
    course_id      BIGINT      NOT NULL,
    semester       INT         NOT NULL,
    internal_marks INT         NOT NULL,      -- 0..40
    external_marks INT         NOT NULL,      -- 0..60
    total_marks    INT,                       -- computed server-side
    grade          VARCHAR(5)                 -- computed server-side
);

CREATE TABLE IF NOT EXISTS notification_db.notifications (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_type  VARCHAR(100)  NOT NULL,
    message     VARCHAR(1000) NOT NULL,
    received_at DATETIME      NOT NULL,
    read_flag   BOOLEAN       NOT NULL DEFAULT FALSE
);
