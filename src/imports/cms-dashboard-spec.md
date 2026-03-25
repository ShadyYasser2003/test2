Prompt — Complete CMS Dashboard (Full CRUD + API Integration + Production Ready)

I want to complete the existing Admin Dashboard (CMS) and make it fully functional and production-ready.

The dashboard should no longer rely on mock data.
All pages must support full CRUD operations (Create, Read, Update, Delete) and be properly connected to a real backend API.

🎯 Main Objective

Transform the current dashboard into a fully operational CMS system that includes:

Full CRUD functionality

Real API integration

Authentication & role-based authorization

Image/file uploads

Proper error handling

Clean, scalable architecture

1️⃣ Required Dashboard Sections (Fully Functional)

All sidebar sections must be completed and operational:

✅ Dashboard Page

Real statistics fetched from API

Recent Activity (logs of create/update/delete actions)

Functional Quick Actions buttons (redirecting to create pages)

✅ Categories Management

Table view with:

Search

Pagination

Sorting

Add Category

Edit Category

Delete Category (with confirmation modal)

Fields:

Title (AR/EN)

Description (AR/EN)

Image upload

Slug

Order

Status (Active / Hidden)

✅ Projects Management

Table view with filters:

By category

By status

Add / Edit / Delete project

Multiple image uploads + cover image

Fields:

Title (AR/EN)

Description (AR/EN)

Category ID

Tags

Featured toggle

Status (Draft / Published)

Display order

External links (Live demo / GitHub / etc.)

✅ Pages (CMS Content Editor)

Manage main website pages:

Home

About

Services

Portfolio

Contact

Each page should allow:

Section-based content editing

Text, buttons, images

Draft / Publish support (if possible)

Version-ready structure

✅ Settings

Company name & logo

Contact information

Social media links

SEO defaults

Language configuration (RTL / LTR support)

✅ Users & Roles

Full CRUD for users

Roles:

Admin (full access)

Editor (limited access – e.g. projects & pages only)

Change password

Enable / Disable user

Role-based access control (RBAC)

2️⃣ Backend API Integration

Replace mock data with real REST API integration.

Required Endpoints (example structure):

/auth/login

/categories

/projects

/pages

/settings

/users

API Handling:

401 → Redirect to login

403 → Unauthorized access message

500 → Global error handler + retry option

Loading states for all requests

Create a centralized API service layer.

3️⃣ Authentication & Security

JWT-based authentication

Secure token storage

Route guards

Role-based permissions

Protected admin routes

4️⃣ UX & Validation Requirements

Strong form validation (required, URL format, min length, etc.)

Loading indicators & skeleton screens

Toast notifications (success / error)

Confirmation before delete

Proper empty states

Graceful error fallback (UI should not break if API fails)

5️⃣ Suggested Database Structure

Design scalable models/tables for:

categories

projects

pages

settings

users

audit_logs (for activity tracking)

📦 Final Expected Outcome

Fully functional CMS dashboard

All buttons operational

Full CRUD working

Secure authentication & role management

Production-ready API integration

Clean and scalable architecture