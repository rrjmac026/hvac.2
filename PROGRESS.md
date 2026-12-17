# Highland Vets Clinic: Codebase Progress

Last updated: December 17, 2026

## Project snapshot

This repository contains a Laravel application that has been moved from Blade-rendered pages to an Inertia.js and React interface. The Blade-to-React conversion is complete: the only Blade view left is the Inertia root view, `resources/views/app.blade.php`. The frontend production bundle compiles and the automated test suite passes, but the main workflows have not yet been comprehensively smoke-tested.

| Area | Current state |
|---|---|
| Backend | Laravel 13 / PHP 8.3, Eloquent models, migrations, controllers, role middleware and a POS service |
| Frontend | Inertia React 3, React 19, Vite 8, Tailwind CSS 3, Ziggy |
| Application layout | Inertia root view, React entry point, shared authenticated/guest layouts and shared navigation components are present |
| Feature coverage | Admin, front-desk, clinic and veterinary page/controller groups are present; see coverage below |
| Production build | `npm run build` succeeds |
| Automated tests | `php artisan test`: 24 passed, 0 failed (61 assertions) |
| Routes | `php artisan route:list` loads 134 routes with no missing controllers |
| End-to-end verification | Not yet completed for the feature workflows |

## Status key

| Status | Meaning |
|---|---|
| Implemented | Relevant source files and route/controller integration are present; this does not imply full workflow verification |
| Build-checked | Included in the successful Vite production build |
| Test-passing | Covered by a passing test in the latest run |
| Needs verification | No suitable automated test or end-to-end check has confirmed the behavior |
| Failing | The latest automated run has a reproducible failure described below |

## Blade cleanup (completed December 17, 2026)

All leftover Blade and Breeze view code has been removed. Nothing was converted to JSX because every deleted file was either already replaced by a React page or was an unrouted Breeze placeholder.

Removed:

- `resources/views/` folders `admin`, `auth`, `components`, `layouts`, `profile`, `staff` and `vet`, plus `dashboard.blade.php` and `welcome.blade.php`.
- `app/View/Components/` (`AppLayout`, `GuestLayout`).
- `Auth/RegisteredUserController`, and the empty `Staff`, `Client` and `Receptionist` dashboard controllers and `Vet/VetDashboardController`.
- Unrouted methods that returned deleted Blade views: `AdminAuditLogController::show` and `AdminReportController::clients`.
- `alpinejs` from `package.json`, the unused `resources/js/bootstrap.js` and the temporary `resources/js/Pages/Test.jsx`.

Kept: `resources/views/app.blade.php` (Inertia root view). `axios` stays because `Pos/Index.jsx` and `Pos/Receipt.jsx` import it directly. `@tailwindcss/forms` stays because `tailwind.config.js` uses it.

## Implemented code areas

### Inertia and shared interface

- `resources/views/app.blade.php` is the Inertia root view.
- `resources/js/app.jsx` is the React/Inertia entry point and resolves the page components.
- `resources/js/Layouts/AuthenticatedLayout.jsx` and `GuestLayout.jsx` provide the shared page shells.
- `resources/js/Components/Navbar.jsx` and `Sidebar.jsx` provide shared navigation. `Form.jsx`, `Details.jsx`, `Pagination.jsx`, `ResourceForm.jsx`, `ResourceIndex.jsx`, `RecordForm.jsx` and `Report.jsx` are reusable UI components.
- `resources/css/app.css`, `layout.css` and `welcome.css` contain the application, layout and welcome-page styles.
- `app/Http/Middleware/HandleInertiaRequests.php` shares the current user's display information, admin low-stock count and success/error flash values with Inertia responses.
- `vite.config.js` includes the Laravel and React/Inertia build integration.

### Authentication and account pages

React pages exist for login, forgot/reset password, password confirmation and email verification under `resources/js/Pages/Auth/`. The matching Laravel auth controllers render Inertia pages, and the auth routes include login, logout, reset, confirmation and verification flows.

Public registration is intentionally disabled: there is no `/register` route and the registration controller and Blade view have been removed.

The profile page is `resources/js/Pages/Profile/Edit.jsx`. Profile updates validate `first_name` and `last_name`, and account deletion uses the model's soft-delete behavior. Both are confirmed as intended and covered by passing tests.

### Role-aware dashboards and access

- `/dashboard` is handled by `DashboardController`, requires authentication plus verified email, and renders `Dashboard.jsx` with role-aware stats for vet, receptionist and assistant users. Administrators are redirected to `/admin`.
- The admin dashboard is provided at `/admin` (`Admin/Dashboard.jsx`).
- Login redirects administrators to `/admin` and everyone else to `/dashboard`. This is confirmed as intended and covered by passing tests.
- The shared `role` middleware and route groups gate administrator, veterinary and front-desk features.
- `HandleInertiaRequests` provides a low-stock count only for administrators and returns zero for other roles.

### Admin and point-of-sale features

| Feature | Backend routes/controllers | React pages | Current scope |
|---|---|---|---|
| Staff/users | `AdminUserController` | `Admin/Users/Index`, `Form`, `Show` | Resource routes for user management |
| Suppliers | `AdminSupplierController` | `Admin/Suppliers/Index`, `Form`, `Show` | Resource routes for supplier management |
| Inventory | `AdminInventoryController` | `Admin/Inventory/Index`, `Form`, `Show` | Inventory resource routes and a stock-adjustment endpoint |
| Purchase orders | `AdminPurchaseOrderController` | `Admin/PurchaseOrders/Index`, `Form`, `Show` | Resource routes and a receive endpoint |
| Reports | `AdminReportController` | `Admin/Reports/Financial`, `Appointments`, `Inventory` | Three report views |
| Audit logs | `AdminAuditLogController` | `Admin/AuditLogs` | Audit-log listing and a table migration |
| POS | `AdminPosController`, `PosService` | `Pos/Index`, `Receipt` | Item search, checkout, receipt, void and daily summary endpoints |

Admin-only routes are grouped under `/admin`. POS routes are available to administrators and receptionists. The POS service creates invoices, invoice lines, payments and stock movements within the controller's database transaction.

### Clinic, front-desk and veterinary features

| Feature | Backend | React pages |
|---|---|---|
| Clients | `Clinic/ClientController` | `Clients/Index`, `Form`, `Show` |
| Pets | `Clinic/PetController` | `Pets/Form` |
| Appointments | `Clinic/AppointmentController` | `Appointments/Index`, `Form` |
| Online bookings | `Clinic/OnlineBookingController` | `OnlineBookings/Index` |
| Invoices | `Clinic/InvoiceController` | `Invoices/Index`, `Show` |
| Messages | `Clinic/MessageController` | `Messages/Index`, `Show` |
| Reminders | `Clinic/ReminderController` | `Reminders/Index` |
| Medical records | `Vet/MedicalRecordController` and shared `VetRecordController` | `Vet/Index`, `Form` |
| Diagnoses | `Vet/DiagnosisController` and shared `VetRecordController` | `Vet/Index`, `Form` |
| Prescriptions | `Vet/PrescriptionController` and shared `VetRecordController` | `Vet/Index`, `Form` |
| Lab results | `Vet/LabResultController` and shared `VetRecordController` | `Vet/Index`, `Form` |
| Vaccinations | `Vet/VaccinationController` and shared `VetRecordController` | `Vet/Index`, `Form` |

Client, pet and appointment routes are available to administrator, receptionist, assistant and vet roles. Online bookings, invoices, reminders and messaging are restricted to administrator/receptionist/assistant roles. Veterinary record routes are restricted to administrator/vet roles. Lab results also have a file-download route.

### Data layer and tests

The `app/Models` directory contains models for users, clients, pets, appointments, inventory, suppliers, purchase orders, invoices/payments, reminders/messages/bookings and veterinary records. Database migrations define these areas and an audit-log table. `AdminSeeder` and `DatabaseSeeder` are present.

The current tests are primarily the Laravel/Breeze auth and profile feature tests (updated to match the current app) plus example tests. There are not yet focused feature tests in the test tree for inventory, purchase orders, reports, audit logging, clinic workflows, veterinary records or POS transactions.

## Latest verification

### Frontend production build

`npm run build` completed successfully after the Blade cleanup (693 modules transformed). Vite reported two warnings that should be reviewed separately:

- The installed Browserslist (`caniuse-lite`) data is nine months old.
- The generated JavaScript chunk (512 kB) is slightly larger than Vite's 500 kB warning threshold.

The build confirms compilation, not browser-level correctness or backend integration.

### Laravel automated tests

`php artisan test` completed with **24 passing and 0 failing tests** (61 assertions).

The six failures recorded earlier were outdated Breeze tests, not application bugs. They were resolved on December 17, 2026:

- `RegistrationTest` was deleted because public registration is disabled.
- The login test was split into an admin test (expects `/admin`) and a non-admin test (expects `/dashboard`).
- The profile update tests now submit `first_name` and `last_name`.
- The account deletion test now asserts a soft delete.

Passing tests cover login, logout, email verification, password confirmation/reset/update, profile display/update/deletion and the example responses. These are framework-level checks and do not replace role-specific workflow testing.

## Known issues and verification risks

These are supported by the current source and remain to be addressed:

1. **POS prices are client-submitted.** `AdminPosController::checkout` validates `items.*.unit_price`, and `PosService` uses that submitted price to calculate invoice totals instead of reloading each inventory item's database selling price.
2. **Voiding a service sale can inflate stock.** Checkout skips stock deduction for service-type inventory items, but `voidInvoice` restores quantity for every invoice line with an inventory item ID.
3. **Audit-log writes are not wired.** The log model, migration and admin listing exist, but no current application code creating `AuditLog` rows was found.
4. **The main business workflows need smoke tests.** In particular, test inventory changes, receiving purchase orders, booking actions, role access, messages/reminders, veterinary records/downloads and POS checkout/void.
5. **POS axios calls do not send `X-Requested-With`.** The header was only set in the removed `bootstrap.js`, which never loaded. Review together with the POS work.
6. **Large frontend bundle and stale browser data warnings** should be reviewed after functionality is stable.

## Recommended next steps

1. Add focused backend tests for pricing and stock behavior in POS, including service item voids; use the database inventory price as the checkout authority.
2. Add audit-log writes at the intended actions and verify that the admin log page receives records.
3. Run authenticated smoke tests for each role and each route group, including negative access checks for disallowed roles.
4. Walk through the clinic, veterinary, inventory, purchase-order, reporting and POS workflows with representative data.
5. Revisit code splitting and update Browserslist data to clear the production build warnings.

## Useful local commands

| Purpose | Command |
|---|---|
| Run Laravel tests | `php artisan test` |
| Build frontend assets | `npm run build` |
| Start the development services | `composer run dev` |
| List routes | `php artisan route:list` |