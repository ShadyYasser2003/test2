# ⚠️ إصلاح أخطاء إدارة المستخدمين

## المشاكل:
1. ❌ `cms_users_role_check constraint violation`
2. ❌ `هذا البريد الإلكتروني مسجل مسبقاً`

## الحل في خطوة واحدة:

### 1. افتح Supabase Dashboard
```
https://app.supabase.com
```

### 2. اذهب إلى SQL Editor

### 3. انسخ والصق من:
```
/supabase/migrations/007_user_management_FINAL.sql
```

### 4. اضغط Run

---

## ✅ بعد تشغيل السكربت:

- يمكنك إضافة مستخدمين بجميع الأدوار (super_admin, admin, editor, viewer)
- لا حدود على عدد المستخدمين
- كلمات المرور مشفرة بـ bcrypt
- أي بريد إلكتروني يعمل (لا حاجة لتأكيد)

---

## 📖 للتفاصيل الكاملة:
راجع `/QUICK_FIX.md`
