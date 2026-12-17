# Highland Vets Clinic: Codebase Progress

Last updated: December 17, 2026

## Project snapshot

This repository contains a Laravel application that has been moved from Blade-rendered pages to an Inertia.js and React interface. The Blade-to-React conversion is complete: the only Blade view left is the Inertia root view, `resources/views/app.blade.php`. The frontend production bundle compiles and the automated test suite passes. Vet, receptionist and assistant workflows are now covered by feature tests; admin pages (other than POS and audit logging) are not yet.

| Area | Current state |
|---|---|
| Backend | Laravel 13 / PHP 8.3, Eloquent models, migrations, controllers, role middleware, a POS service and an audit observer |
| Frontend | Inertia React 3, React 19, Vite 8, Tailwind CSS 3, Ziggy |
| Application layout | Inertia root view, React entry point, shared authenticated/guest layouts and shared navigation components are present |
| Feature coverage | Admin, front-desk, clinic and veterinary page/controller groups are present; see coverage below |
| Production build | `npm run build` succeeds |
| Automated tests | `php artisan test`: 83 passed, 0 failed |
| Routes | `php artisan route:list` loads 134 routes with no missing controllers |
| End-to-end verification | Vet and front-desk workflows covered by tests; admin workflows and browser-level checks still pending |

## Status key

| Status | Meaning |
|---|---|
| Implemented | Relevant source files and route/controller integration are present; this does not imply full workflow verification |
| Build-checked | Included in the successful Vite production build |
| Test-passing | Covered by a passing test in the latest run |
| Needs verification | No suitable automated test or end-to-end check has confirmed the behavior |
| Failing | The latest automated run has a reproducible failure described below |

## Completed work

### Blade cleanup (December 17, 2026)

All leftover Blade and Breeze view code has been removed. Nothing was converted to JSX because every deleted file was either already replaced by a React page or was an unrouted Breeze placeholder.

Removed:

- `resources/views/` folders `admin`, `auth`, `components`, `layouts`, `profile`, `staff` and `vet`, plus `dashboard.blade.php` and `welcome.blade.php`.
- `app/View/Components/` (`AppLayout`, `GuestLayout`).
- `Auth/RegisteredUserController`, and the empty `Staff`, `Client` and `Receptionist` dashboard controllers and `Vet/VetDashboardController`.
- Unrouted methods that returned deleted Blade views: `AdminAuditLogController::show` and `AdminReportController::clients`.
- `alpinejs` from `package.json`, the unused `resources/js/bootstrap.js` and the temporary `resources/js/Pages/Test.jsx`.

Kept: `resources/views/app.blade.php` (Inertia root view). `axios` stays because `Pos/Index.jsx` and `Pos/Receipt.jsx` import it directly. `@tailwindcss/forms` stays because `tailwind.config.js` uses it.

### Product decisions (confirmed)

- Public registration is disabled (no `/register` route).
- Login redirects administrators to `/admin` and everyone else to `/dashboard`.
- Profiles use `first_name` and `last_name`.
- Account deletion is a soft delete.

### Legacy tests aligned

The six failures from the inherited Breeze tests were resolved: `RegistrationTest` deleted, the login test split into admin and non-admin cases, profile tests moved to `first_name` / `last_name`, and the deletion test asserts a soft delete.

### POS fixes

- `PosService::processCheckout` now ignores the client-submitted `unit_price` for inventory lines and uses the item's database `selling_price`. Inactive or deleted items are rejected with a 422.
- `PosService::voidInvoice` no longer restores stock for service-type items.
- Covered by `tests/Feature/PosTest.php` (4 tests).

### Audit logging

- `app/Observers/AuditObserver.php` writes `created`, `updated` and `deleted` rows for `User`, `Supplier`, `InventoryItem`, `PurchaseOrder` and `Invoice`, so POS checkout and void are logged through the invoice.
- Login and logout events are logged from `AppServiceProvider`.
- Passwords, remember tokens and `updated_at` are never written. Updates that only change `stock_quantity` are skipped because `stock_movements` already tracks them.
- The `viewed` action is not logged.
- Covered by `tests/Feature/AuditLogTest.php` (4 tests).

### Role coverage

| Test file | Covers |
|---|---|
| `RoleAccessTest` | 5 route groups × 4 roles plus guest redirects (allowed roles are not blocked, disallowed roles get 403) |
| `VetPagesTest` | Vet: index, create, add, edit and remove for medical records, diagnoses, prescriptions, vaccinations and lab results; lab file upload and download; dashboard |
| `FrontDeskPagesTest` | Receptionist and assistant: clients and pets, appointments (including status), online bookings (approve and reject), invoices, reminders, messages and dashboard |
| `AuthenticationTest`, `ProfileTest` and the other Breeze tests | Login, logout, verification, password flows, profile |

Navigation was reviewed by reading `Sidebar.jsx`: every link in the vet, receptionist and assistant menus points to a route that role can open, and the assistant menu hides POS.

## Implemented code areas

### Inertia and shared interface

- `resources/views/app.blade.php` is the Inertia root view.
- `resources/js/app.jsx` is the React/Inertia entry point and resolves the page components.
- `resources/js/Layouts/AuthenticatedLayout.jsx` and `GuestLayout.jsx` provide the shared page shells.
- `resources/js/Components/Navbar.jsx` and `Sidebar.jsx` provide shared navigation. `Form.jsx`, `Details.jsx`, `Pagination.jsx`, `ResourceForm.jsx`, `ResourceIndex.jsx`, `RecordForm.jsx` and `Report.jsx` are reusable UI components.
- `resources/css/app.css`, `layout.css` and `welcome.css` contain the application, layout and welcome-page styles.
- `app/Http/Middleware/HandleInertiaRequests.php` shares the current user's display information, admin low-stock count and success/error flash values with Inertia responses.

### Authentication and account pages

React pages exist for login, forgot/reset password, password confirmation and email verification under `resources/js/Pages/Auth/`. The profile page is `resources/js/Pages/Profile/Edit.jsx`.

### Role-aware dashboards and access

- `/dashboard` is handled by `DashboardController`, requires authentication plus verified email, and renders the shared `Dashboard.jsx` with role-aware stats for vet, receptionist and assistant users. Administrators are redirected to `/admin` (`Admin/Dashboard.jsx`).
- The shared `role` middleware and route groups gate administrator, veterinary and front-desk features.
- `HandleInertiaRequests` provides a low-stock count only for administrators.

### Admin and point-of-sale features

| Feature | Backend routes/controllers | React pages |
|---|---|---|
| Staff/users | `AdminUserController` | `Admin/Users/Index`, `Form`, `Show` |
| Suppliers | `AdminSupplierController` | `Admin/Suppliers/Index`, `Form`, `Show` |
| Inventory | `AdminInventoryController` (resource routes and `adjust`) | `Admin/Inventory/Index`, `Form`, `Show` |
| Purchase orders | `AdminPurchaseOrderController` (resource routes and `receive`) | `Admin/PurchaseOrders/Index`, `Form`, `Show` |
| Reports | `AdminReportController` | `Admin/Reports/Financial`, `Appointments`, `Inventory` |
| Audit logs | `AdminAuditLogController` | `Admin/AuditLogs` |
| POS | `AdminPosController`, `PosService` | `Pos/Index`, `Receipt` |

Admin-only routes are grouped under `/admin`. POS routes are available to administrators and receptionists.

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
| Medical records, diagnoses, prescriptions, lab results, vaccinations | `Vet/*Controller` on shared `VetRecordController` | `Vet/Index`, `Form` |

Client, pet and appointment routes are available to administrator, receptionist, assistant and vet roles. Online bookings, invoices, reminders and messaging are restricted to administrator/receptionist/assistant. Veterinary record routes are restricted to administrator/vet. Lab results also have a file-download route.

## Latest verification

- `npm run build` succeeds (693 modules). Vite warns about stale Browserslist data and a 512 kB chunk (slightly over the 500 kB threshold).
- `php artisan test`: **83 passed, 0 failed**.
- `php artisan route:list`: 134 routes, no missing controllers.

The build and tests confirm compilation and backend behavior, not browser-level correctness.

## What's left to do

### Fixes (in priority order)

1. **Purchase order receiving** (`AdminPurchaseOrderController::receive`). It allows receiving a cancelled order, and it accepts item IDs that belong to a different order, which can add stock to the wrong item. Decision pending on whether to allow receiving more than the ordered quantity (leaning yes).
2. **Stock adjustments** (`AdminInventoryController::adjust`). Stock is read without a lock, so two simultaneous adjustments can overwrite each other. Wrap in a transaction with `lockForUpdate`, as `PosService` already does.
3. **Soft-deleted pets in vet records** (`VetRecordController`). The `pet_id` check accepts soft-deleted pets, so a record can be attached to a deleted pet.
4. **POS `X-Requested-With` header.** It was only set in the removed `bootstrap.js` and never loaded. Review together with the POS pages.

### Decisions needed

- Should vets only edit and delete their own records? Today any vet can edit or delete any record, even though `user_id` stores the author.
- Should the audit log also cover clinic and vet records (clients, pets, appointments, medical records) and payments? It currently covers users, suppliers, inventory, purchase orders and invoices.

### Testing gaps

- Admin pages are not covered by feature tests: users, suppliers, inventory (including `adjust`), purchase orders (including `receive`) and the three reports.
- POS is tested only as admin. Receptionist checkout, void and the receipt page are not tested.
- Tests confirm status codes and database changes, not what renders in the browser. A manual browser pass per role is still pending.

### Optional improvements

- Separate dashboards per role (`Dashboards/Vet.jsx`, `Receptionist.jsx`, `Assistant.jsx`). Today all three share `Dashboard.jsx` with role-specific stat cards.
- Code splitting and a Browserslist update to clear the build warnings.

## Useful local commands

| Purpose | Command |
|---|---|
| Run Laravel tests | `php artisan test` |
| Build frontend assets | `npm run build` |
| Start the development services | `composer run dev` |
| List routes | `php artisan route:list` |