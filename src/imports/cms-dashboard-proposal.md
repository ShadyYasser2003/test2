# CMS Dashboard Structure Optimization Proposal

## Objective

Improve the structure, usability, and clarity of the CMS dashboard by reorganizing the sidebar navigation, grouping related modules together, removing unnecessary sections, and fixing the dashboard summary statistics to display accurate data.

The goal is to make the dashboard cleaner, easier to navigate, and more logically organized for administrators.

---

# 1. Sidebar Navigation Reorganization

The current sidebar contains many tabs that are not grouped logically, which makes navigation harder for the admin.
The dashboard should be reorganized by grouping related features under clear sections.

## Required Changes

### Content Management

Group all content-related items under one section:

* التصنيفات
* المشاريع
* فئات المدونة
* المقالات
* آراء العملاء

These items are all related to **content management**, so they should appear together.

---

### Recruitment Management

Group recruitment features together:

* الوظائف
* طلبات التوظيف

These two features are directly related and should appear in the same section called:

**إدارة التوظيف**

---

### Communication Management

Create a section for communication features:

* رسائل التواصل

Section name:

**إدارة الرسائل**

---

### System Management

Group system-related tools:

* المستخدمين
* الإعدادات

Section name:

**إدارة النظام**

---

# 2. Remove Pages Tab

The **"الصفحات" (Pages)** tab should be completely removed from the sidebar navigation.

Requirements:

* Remove the sidebar menu item.
* Remove the related route if unused.
* Ensure there are no broken links referencing the pages section.

---

# 3. Improve Dashboard Overview Statistics

The **Dashboard Overview (لوحة التحكم)** should correctly display summary statistics for all main resources.

## Required Fixes

The dashboard cards should correctly fetch and display counts for:

* عدد المستخدمين
* عدد المشاريع
* عدد التصنيفات
* عدد مقالات المدونة
* عدد فئات المدونة

### Requirements

1. Ensure each card fetches the correct data source.
2. Fix any broken queries or incorrect API calls.
3. Ensure numbers update dynamically from the database.
4. Ensure loading states work properly.
5. Prevent incorrect or empty values from being displayed.

Example:

```
Users Count
Projects Count
Categories Count
Blog Posts Count
Blog Categories Count
```

---

# 4. UI Improvements

* Keep the dashboard layout clean and minimal.
* Ensure cards display numbers clearly.
* Ensure icons remain consistent with their category.
* Maintain RTL layout for Arabic UI.

---

# 5. Performance

Ensure the dashboard:

* Loads statistics efficiently
* Uses optimized API queries
* Avoids unnecessary data fetching

---

# Expected Result

After implementing these improvements:

* The dashboard sidebar will be logically organized.
* Related features will be grouped together.
* The unnecessary "Pages" tab will be removed.
* The overview dashboard will show accurate statistics.
* Navigation will become simpler and more intuitive.

---

# Priority

High — This update improves usability, navigation clarity, and admin productivity.
