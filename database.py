import sqlite3

DB_NAME = "attendance_system.db"


def get_connection():
    """إنشاء اتصال بقاعدة بيانات SQLite وتفعيل المفاتيح الأجنبية."""
    conn = sqlite3.connect(DB_NAME)
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def initialize_database():
    """إنشاء جداول الطلاب، المقررات، وسجلات الحضور."""
    with get_connection() as conn:
        cursor = conn.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS courses (
                course_code TEXT PRIMARY KEY,
                course_name TEXT NOT NULL,
                total_lectures INTEGER NOT NULL CHECK(total_lectures > 0),
                max_absence_rate REAL NOT NULL DEFAULT 25.0 CHECK(max_absence_rate > 0 AND max_absence_rate <= 100)
            )
        """)

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS students (
                student_id TEXT PRIMARY KEY,
                full_name TEXT NOT NULL,
                course_code TEXT NOT NULL,
                FOREIGN KEY (course_code) REFERENCES courses (course_code) ON DELETE CASCADE
            )
        """)

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS attendance_records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id TEXT NOT NULL,
                course_code TEXT NOT NULL,
                lecture_date TEXT NOT NULL,
                status TEXT NOT NULL CHECK(status IN ('P', 'A')),
                FOREIGN KEY (student_id) REFERENCES students (student_id) ON DELETE CASCADE,
                FOREIGN KEY (course_code) REFERENCES courses (course_code) ON DELETE CASCADE,
                UNIQUE(student_id, course_code, lecture_date)
            )
        """)

        conn.commit()
