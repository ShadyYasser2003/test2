# 📧 Contact Us Page - Setup Guide

## ✅ Features Implemented

### Frontend:
- ✅ Professional Contact Us page at `/contact-us`
- ✅ Hero section with gradient background
- ✅ Quick contact options (Phone, Email, WhatsApp)
- ✅ Contact form with validation
- ✅ Success message with WhatsApp redirect
- ✅ WhatsApp floating button
- ✅ Full bilingual support (Arabic/English)
- ✅ Responsive design

### Admin Dashboard:
- ✅ Contact Messages management at `/admin/contact-messages`
- ✅ View all messages with search & filter
- ✅ Statistics dashboard
- ✅ Status management (Unread, Read, Replied, Archived)
- ✅ Quick actions (Email, WhatsApp, Call)
- ✅ Delete messages

### Database:
- ✅ `contact_messages` table with RLS policies
- ✅ Status tracking system
- ✅ Sample data for testing

---

## 🚀 Setup (One Step!)

### 1️⃣ Run SQL Script

1. Open **Supabase Dashboard → SQL Editor**
2. Copy content of `/SETUP_CONTACT_DATABASE.sql`
3. Paste and click **Run**
4. ✅ Done!

---

## 📝 Form Fields

### Required:
- **Full Name** - اسم العميل
- **Email** - البريد الإلكتروني
- **Phone** - رقم الهاتف
- **Service** - الخدمة المطلوبة (Dropdown)
- **Message** - الرسالة

### Optional:
- **Company Name** - اسم الشركة (للشركات فقط)

---

## 🎨 Service Options

**Arabic:**
- تطوير مواقع الويب
- تطوير تطبيقات الجوال
- تصميم UI/UX
- DevOps والسحابة
- استشارات تقنية

**English:**
- Web Development
- Mobile App Development
- UI/UX Design
- DevOps & Cloud
- Consultation

---

## 💬 WhatsApp Integration

### Configuration:
Edit `/src/app/pages/ContactUs.tsx` line 26:

```tsx
const whatsappNumber = '201234567890'; // YOUR WHATSAPP NUMBER
```

**Format:** Country code + number (no + or spaces)  
**Example:** `201234567890` for Egypt +20 123 456 7890

### Features:
- ✅ Quick contact card in hero section
- ✅ Floating button (bottom right)
- ✅ Auto-redirect after form submission
- ✅ Pre-filled message with user's name

---

## 📱 Admin Panel Features

### Statistics Dashboard:
- Total messages
- Unread count
- Read count
- Replied count
- Archived count

### Search & Filter:
- Search by name, email, phone, company, or message
- Filter by status (All, Unread, Read, Replied, Archived)

### Message Actions:
- **View** - Full message details
- **Mark as Read** - Change status to "Read"
- **Mark as Replied** - Change status to "Replied"
- **Archive** - Move to archived
- **Delete** - Remove permanently

### Quick Actions:
- 📧 Send Email (opens email client)
- 💬 WhatsApp (opens WhatsApp chat)
- 📞 Call (initiates phone call)

---

## 🔒 Security

### RLS Policies:
✅ **Anyone can submit** - Public form access  
✅ **Authenticated users can view** - Admin-only viewing  
✅ **Authenticated users can update** - Status management  
✅ **Authenticated users can delete** - Message deletion

---

## 🧪 Testing

### 1. Test Contact Form:
1. Go to `/contact-us`
2. Fill all required fields
3. Submit form
4. ✅ Success message should appear
5. Click "Continue on WhatsApp" button
6. ✅ WhatsApp should open with pre-filled message

### 2. Test Admin Panel:
1. Login to `/admin/login`
2. Go to "رسائل التواصل"
3. ✅ Should see submitted message
4. Click "عرض" to view details
5. Change status to "Read"
6. ✅ Status should update

### 3. Test Search & Filter:
1. Enter search query
2. ✅ Messages should filter instantly
3. Change status filter
4. ✅ List should update

---

## 📊 Database Table Structure

```sql
contact_messages (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company_name TEXT,
  service_required TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Status Values:
- `unread` - New message (Yellow badge)
- `read` - Viewed by admin (Blue badge)
- `replied` - Admin responded (Green badge)
- `archived` - Archived message (Gray badge)

---

## 🎯 Usage Workflow

### For Visitors:
1. Visit `/contact-us`
2. Choose contact method:
   - Fill form for detailed inquiry
   - Click WhatsApp for instant chat
   - Use phone/email for direct contact

### For Admins:
1. New message arrives → Status: `unread`
2. Admin views message → Status: `read`
3. Admin responds → Status: `replied`
4. Archive old messages → Status: `archived`

---

## 🎨 Customization

### Change Colors:
Edit gradient colors in `/src/app/pages/ContactUs.tsx`:
```tsx
bg-gradient-to-br from-purple-50 via-white to-blue-50
```

### Change Contact Info:
Update in `/src/app/pages/ContactUs.tsx`:
- **Phone:** Line 130 (`href="tel:+201234567890"`)
- **Email:** Line 149 (`href="mailto:info@sofcoresystems.com"`)
- **WhatsApp:** Line 26 (`const whatsappNumber`)

### Add More Services:
Edit services array in `/src/app/pages/ContactUs.tsx` line 29:
```tsx
const services = language === 'ar' 
  ? ['خدمة 1', 'خدمة 2', ...]
  : ['Service 1', 'Service 2', ...];
```

---

## ⚡ Quick Links

### Frontend:
- **Contact Page:** `/contact-us`
- **Main Component:** `/src/app/pages/ContactUs.tsx`

### Admin:
- **Admin Panel:** `/admin/contact-messages`
- **Admin Component:** `/src/app/pages/admin/ContactMessages.tsx`

### API:
- **API Functions:** `/src/app/api/contactApi.ts`
- **Database Script:** `/SETUP_CONTACT_DATABASE.sql`

---

## 🐛 Troubleshooting

### Issue: Form not submitting
**Solution:** Check if database table is created and RLS policies are active

### Issue: Admin can't view messages
**Solution:** Make sure user is logged in with authenticated account

### Issue: WhatsApp link not working
**Solution:** Verify phone number format (no spaces, no + sign)

### Issue: Messages not appearing in admin
**Solution:** Run SQL script again to ensure table and policies exist

---

## 📱 Mobile Responsiveness

✅ Form adapts to mobile screens  
✅ Quick contact cards stack vertically  
✅ Admin panel fully responsive  
✅ WhatsApp floating button visible on mobile  
✅ Touch-friendly buttons and inputs  

---

## 🎉 Success Criteria

After setup, you should have:

✅ Working contact form at `/contact-us`  
✅ WhatsApp integration (3 locations)  
✅ Admin panel at `/admin/contact-messages`  
✅ Messages saved in database  
✅ Full bilingual support  
✅ Status management system  
✅ Search and filter functionality  

---

**Date:** March 4, 2026  
**Status:** ✅ Complete & Production Ready  
**Support:** Full Arabic & English