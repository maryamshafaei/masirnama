# Architecture

Stack: Next.js, TypeScript, Tailwind CSS, Supabase (Auth, PostgreSQL, RLS, Storage), Recharts, server-side Excel/PDF processing.

## Principles
- Security by design; access rules live in the database (RLS).
- School data isolation at the database level.
- Teachers see only authorized classes and students; guardians only linked children; students only their own record.
- Audit logs for sensitive changes. Files in private storage.
- AI is added after the core is reliable.

## Planned entities
profiles, schools, districts, students, guardians, guardian_students, school_members, school_invitations,
school_verifications, school_settings, academic_years, grading_periods, classes, subjects, enrollments,
assessments, grades, topics, academic_standards, import_jobs, student_interests, analysis_reports, audit_logs.
