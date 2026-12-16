# Highland Vets Clinic: Blade to React Progress

Last updated: December 16, 2026

**Stack:** Laravel 13, Inertia.js, React, Tailwind CSS v3, Vite 8, Ziggy. Web only, no mobile app.

## Status legend

| Mark | Meaning |
|---|---|
| ✅ | Confirmed working |
| 🧪 | Code provided, not yet tested or confirmed |
| ⬜ | Not started |

## Overview

| Step | Area | Status |
|---|---|---|
| 1 | Review project files | ✅ |
| 2 | Inertia + React setup (test page rendered) | ✅ |
| 3 | Layout, navbar, sidebar | 🧪 |
| 4 | Auth pages | 🧪 |
| 5 | Admin pages with existing controllers | 🧪 |
| 6 | Clinic pages | ⬜ |
| 7 | Vet, receptionist and other role pages | ⬜ |
| 8 | Profile, welcome, cleanup | ⬜ |

## Files by step

All paths are under `resources/js/` unless they start with another folder.

### Setup

| File | Change | Status |
|---|---|---|
| `resources/views/app.blade.php` | Inertia root view | ✅ |
| `app.jsx` | Inertia entry point with explicit page resolver | ✅ |
| `Pages/Test.jsx` | Temporary test page, safe to delete | ✅ |
| `vite.config.js` | React and Inertia plugins | ✅ |
| `app/Http/Middleware/HandleInertiaRequests.php` | Shares `auth`, `lowStockCount`, `flash` | 🧪 |
| `bootstrap/app.php` | Registers Inertia middleware | ✅ |
| `tailwind.config.js` | Scans `.jsx`, uses class dark mode | 🧪 |

### Layout

| File | Purpose | Status |
|---|---|---|
| `resources/css/layout.css` | Navbar and sidebar styles copied from Blade | 🧪 |
| `Layouts/AuthenticatedLayout.jsx` | Main layout, dark mode, flash messages | 🧪 |
| `Components/Navbar.jsx` | Top bar and profile dropdown | 🧪 |
| `Components/Sidebar.jsx` | One menu component for all roles | 🧪 |

The dashboard once showed unstyled navigation. A fix for `layout.css` was given but not yet confirmed.

### Auth

| File | Status |
|---|---|
| `Layouts/GuestLayout.jsx` | 🧪 |
| `Components/Form.jsx` | 🧪 |
| `Pages/Auth/Login.jsx` | 🧪 |
| `Pages/Auth/ForgotPassword.jsx` | 🧪 |
| `Pages/Auth/ResetPassword.jsx` | 🧪 |
| `Pages/Auth/ConfirmPassword.jsx` | 🧪 |
| `Pages/Auth/VerifyEmail.jsx` | 🧪 |

Controllers to update: `AuthenticatedSessionController`, `PasswordResetLinkController`, `NewPasswordController`, `ConfirmablePasswordController`, `EmailVerificationPromptController`. Remove both `register` routes in `routes/auth.php`.

### Admin

| Module | React files | Backend changes | Status |
|---|---|---|---|
| Dashboard | `Pages/Admin/Dashboard.jsx` | `AdminDashboardController` | 🧪 data loads |
| Shared CRUD | `Components/ResourceIndex.jsx`, `ResourceForm.jsx` | none | 🧪 |
| Staff | `Pages/Admin/Users/Index.jsx`, `Form.jsx` | `AdminUserController` | 🧪 |
| Suppliers | `Pages/Admin/Suppliers/Index.jsx`, `Form.jsx` | `AdminSupplierController` | 🧪 |
| Inventory | `Pages/Admin/Inventory/Index.jsx`, `Form.jsx`, `Show.jsx` | `AdminInventoryController`, `InventoryItem`, adjust route | 🧪 |
| Purchase Orders | `Pages/Admin/PurchaseOrders/Index.jsx`, `Form.jsx`, `Show.jsx` | `AdminPurchaseOrderController`, `PurchaseOrder`, receive route | 🧪 |
| Reports | `Components/Report.jsx`, `Pages/Admin/Reports/Financial.jsx`, `Appointments.jsx`, `Inventory.jsx` | `AdminReportController` | 🧪 |
| Audit Logs | `Pages/Admin/AuditLogs.jsx` | `AdminAuditLogController`, `audit_logs` migration (run `php artisan migrate`) | 🧪 |
| POS | `Pages/Pos/Index.jsx`, `Receipt.jsx` | `AdminPosController`, `PosService`, print CSS | 🧪 |

## Testing checklist

- [ ] Navbar and sidebar are styled, and dark mode toggles
- [ ] Log in, log out, forgot password
- [ ] Add, edit and remove a staff account and a supplier
- [ ] Add an inventory item and adjust its stock
- [ ] Create a purchase order, receive it, check the stock
- [ ] Open all three reports and apply a date range
- [ ] Open Audit Logs
- [ ] POS: cash sale, short cash (should fail), receipt, print, void

## Known issues

- The `Clinic` controllers and most `Vet` controllers in `routes/web.php` are not in the file tree, so those links will error.
- Voiding a sale adds stock back to **service** items, although selling them never deducts it. Needs a fix in `PosService::voidInvoice`.
- POS checkout trusts the price sent by the browser. The server should read prices from the database.
- Nothing seen so far writes audit log entries.
- Vets see Appointments and Clients in the sidebar but the routes block them. Assistants see POS but are blocked too.
- Old Blade layout loads Alpine twice (`app.js` and the CDN).
- Removing registration will make `RegistrationTest.php` fail, so delete or update that test.

## Simplified during conversion

These can be restored during polishing:

- Stat cards and custom styling on the Staff and Suppliers pages
- Role filter (Staff), type and low-stock filters (Inventory)
- View pages for Staff and Suppliers
- Report charts
- Some navbar dropdown text and the sidebar footer

## Next

1. Test the checklist above and fix any errors
2. Invoices, Messages, Reminders
3. Appointments, Clients, Pets, Online Bookings
4. Vet pages: Medical Records, Diagnoses, Prescriptions, Vaccinations, Lab Results
5. Role dashboards
6. Profile and welcome pages
7. Delete unused Blade files, Alpine and `Pages/Test.jsx`
