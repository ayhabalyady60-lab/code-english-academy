from datetime import datetime
from database import get_connection


def add_course(course_code: str, course_name: str, total_lectures: int, max_absence_rate: float = 25.0):
    """إضافة مقرر دراسي جديد."""
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO courses (course_code, course_name, total_lectures, max_absence_rate)
            VALUES (?, ?, ?, ?)
            """,
            (course_code.strip().upper(), course_name.strip(), total_lectures, max_absence_rate),
        )
        conn.commit()


def add_student(student_id: str, full_name: str, course_code: str):
    """تسجيل طالب في مقرر دراسي."""
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO students (student_id, full_name, course_code)
            VALUES (?, ?, ?)
            """,
            (student_id.strip(), full_name.strip(), course_code.strip().upper()),
        )
        conn.commit()


def record_attendance(student_id: str, course_code: str, status: str, lecture_date: str | None = None):
    """
    تسجيل حضور أو غياب طالب في محاضرة.
    status: 'P' للحضور (Present) أو 'A' للغياب (Absent).
    """
    status_clean = status.strip().upper()
    if status_clean not in ("P", "A"):
        raise ValueError("الحالة يجب أن تكون P للحضور أو A للغياب.")

    date_str = lecture_date.strip() if lecture_date else datetime.now().strftime("%Y-%m-%d")
    datetime.strptime(date_str, "%Y-%m-%d")  # التحقق من صحة صيغة التاريخ

    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO attendance_records (student_id, course_code, lecture_date, status)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(student_id, course_code, lecture_date)
            DO UPDATE SET status = excluded.status
            """,
            (student_id.strip(), course_code.strip().upper(), date_str, status_clean),
        )
        conn.commit()


def get_student_report(course_code: str):
    """
    حساب إحصائيات الحضور والغياب ونسبة الغياب لكل طالب في مقرر معين.
    نسبة الغياب تُحسب كنسبة من إجمالي محاضرات المقرر المعتمدة (total_lectures)
    لتعكس أثر الغياب التراكمي حتى حد الحرمان.
    """
    code = course_code.strip().upper()
    with get_connection() as conn:
        course_row = conn.execute(
            "SELECT course_name, total_lectures, max_absence_rate FROM courses WHERE course_code = ?",
            (code,),
        ).fetchone()

        if not course_row:
            raise ValueError("المقرر غير موجود.")

        course_name, total_lectures, max_rate = course_row

        rows = conn.execute(
            """
            SELECT
                s.student_id,
                s.full_name,
                SUM(CASE WHEN ar.status = 'P' THEN 1 ELSE 0 END) AS present_count,
                SUM(CASE WHEN ar.status = 'A' THEN 1 ELSE 0 END) AS absent_count
            FROM students s
            LEFT JOIN attendance_records ar
                ON s.student_id = ar.student_id AND s.course_code = ar.course_code
            WHERE s.course_code = ?
            GROUP BY s.student_id, s.full_name
            ORDER BY s.full_name ASC
            """,
            (code,),
        ).fetchall()

    report = []
    for student_id, full_name, present_c, absent_c in rows:
        present_count = present_c or 0
        absent_count = absent_c or 0
        absence_rate = (absent_count / total_lectures) * 100
        is_warned = absence_rate >= max_rate
        report.append(
            {
                "student_id": student_id,
                "full_name": full_name,
                "present": present_count,
                "absent": absent_count,
                "total_lectures": total_lectures,
                "absence_rate": round(absence_rate, 2),
                "max_rate": max_rate,
                "warning": is_warned,
            }
        )

    return course_name, report
