import sqlite3
from database import initialize_database
from attendance_system import (
    add_course,
    add_student,
    record_attendance,
    get_student_report,
)


def print_menu():
    print("\n=== نظام تتبع الحضور والغياب والإنذارات (أولى جامعة) ===")
    print("1. إضافة مقرر دراسي")
    print("2. إضافة طالب إلى مقرر")
    print("3. تسجيل حضور / غياب محاضرة")
    print("4. عرض تقرير الحضور والغياب الكامل")
    print("5. عرض قائمة الطلاب المهددين بالإنذار / الحرمان")
    print("0. خروج")


def handle_add_course():
    code = input("كود المقرر (مثال: CS101): ").strip()
    name = input("اسم المقرر: ").strip()
    total = int(input("إجمالي عدد محاضرات الفصل الدراسي: ").strip())
    max_rate_raw = input("الحد الأقصى لنسبة الغياب المسموحة % (الافتراضي 25): ").strip()
    max_rate = float(max_rate_raw) if max_rate_raw else 25.0

    add_course(code, name, total, max_rate)
    print("تمت إضافة المقرر بنجاح.")


def handle_add_student():
    student_id = input("الرقم الجامعي للطالب: ").strip()
    full_name = input("اسم الطالب الكامل: ").strip()
    course_code = input("كود المقرر: ").strip()

    add_student(student_id, full_name, course_code)
    print("تم تسجيل الطالب في المقرر بنجاح.")


def handle_record_attendance():
    course_code = input("كود المقرر: ").strip()
    student_id = input("الرقم الجامعي للطالب: ").strip()
    status = input("الحالة (P للحضور / A للغياب): ").strip()
    date_input = input("تاريخ المحاضرة YYYY-MM-DD (اتركه فارغاً لتاريخ اليوم): ").strip()

    record_attendance(student_id, course_code, status, date_input or None)
    print("تم تسجيل حالة المحاضرة بنجاح.")


def handle_report(warnings_only: bool = False):
    course_code = input("أدخل كود المقرر لعرض التقرير: ").strip()
    course_name, rows = get_student_report(course_code)

    print(f"\nالمقرر: {course_name} ({course_code.upper()})")
    print("-" * 78)
    print(f"{'الرقم الجامعي':<14} {'الاسم':<22} {'حضور':<7} {'غياب':<7} {'نسبة الغياب':<14} {'الحالة'}")
    print("-" * 78)

    shown = 0
    for r in rows:
        if warnings_only and not r["warning"]:
            continue
        shown += 1
        status_label = "إنذار / حرمان" if r["warning"] else "منتظم"
        print(
            f"{r['student_id']:<14} {r['full_name']:<22} {r['present']:<7} "
            f"{r['absent']:<7} {r['absence_rate']:<13}% {status_label}"
        )

    if shown == 0:
        msg = "لا يوجد طلاب متجاوزون لحد الغياب في هذا المقرر." if warnings_only else "لا يوجد طلاب مسجلون في هذا المقرر."
        print(msg)


def main():
    initialize_database()
    while True:
        print_menu()
        choice = input("اختر رقماً: ").strip()

        try:
            if choice == "1":
                handle_add_course()
            elif choice == "2":
                handle_add_student()
            elif choice == "3":
                handle_record_attendance()
            elif choice == "4":
                handle_report(warnings_only=False)
            elif choice == "5":
                handle_report(warnings_only=True)
            elif choice == "0":
                print("تم إغلاق البرنامج.")
                break
            else:
                print("خيار غير صحيح، حاول مرة أخرى.")
        except (ValueError, sqlite3.IntegrityError) as exc:
            print(f"خطأ في البيانات: {exc}")


if __name__ == "__main__":
    main()
