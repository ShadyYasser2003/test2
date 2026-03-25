Proposal: Implement Job Application System for Join Us Page

بعد الانتهاء من نظام إضافة وإدارة الوظائف من الداشبورد، أحتاج الآن إضافة نظام التقديم على الوظائف (Job Application System) بحيث يمكن للزوار التقديم مباشرة على الوظائف المتاحة.

الهدف هو جعل صفحة Join Us تتيح للمرشحين إرسال طلباتهم بشكل احترافي مع إمكانية إدارة هذه الطلبات من لوحة التحكم.

1️⃣ Apply Button Behavior

كل وظيفة معروضة في صفحة Join Us تحتوي على زر:

Apply Now

عند الضغط عليه يتم:

فتح Application Form Modal
أو

الانتقال إلى صفحة Job Application

2️⃣ Job Application Form

النموذج يجب أن يحتوي على الحقول التالية:

Personal Information

Full Name

Email Address

Phone Number

Country / Location

Professional Information

LinkedIn Profile (optional)

Portfolio / GitHub (optional)

Years of Experience

File Upload

رفع الملفات:

Upload CV (PDF only)

يتم رفع الملف إلى:

Supabase Storage

Additional Message

حقل:

Cover Letter / Message

ليتمكن المتقدم من كتابة رسالة مختصرة.

3️⃣ Database Table

إنشاء جدول جديد:

job_applications

fields:

id

job_id

applicant_name

email

phone

location

linkedin

portfolio

experience_years

cover_letter

cv_file_url

created_at

status

4️⃣ Save Application Data

عند الضغط على Submit Application:

يتم حفظ البيانات في قاعدة البيانات

يتم حفظ رابط CV

يتم ربط الطلب بالوظيفة عبر job_id

5️⃣ Success Feedback

بعد إرسال الطلب بنجاح:

يظهر Success Message
مثلاً:

Your application has been submitted successfully. Our team will review it soon.

6️⃣ Validation

يجب إضافة:

Required fields validation

Email validation

File type validation (PDF only)

File size limit

7️⃣ Dashboard Integration

إضافة صفحة في الداشبورد باسم:

Job Applications

تعرض:

Applicant Name

Job Title

Email

CV Download

Date

مع إمكانية:

View Application

Download CV