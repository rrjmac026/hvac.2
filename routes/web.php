<?php

use App\Http\Controllers\Admin\AdminAuditLogController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminInventoryController;
use App\Http\Controllers\Admin\AdminPosController;
use App\Http\Controllers\Admin\AdminPurchaseOrderController;
use App\Http\Controllers\Admin\AdminReportController;
use App\Http\Controllers\Admin\AdminSupplierController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Clinic\AppointmentController;
use App\Http\Controllers\Clinic\ClientController;
use App\Http\Controllers\Clinic\InvoiceController;
use App\Http\Controllers\Clinic\MessageController;
use App\Http\Controllers\Clinic\OnlineBookingController;
use App\Http\Controllers\Clinic\PetController;
use App\Http\Controllers\Clinic\ReminderController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Vet\DiagnosisController;
use App\Http\Controllers\Vet\LabResultController;
use App\Http\Controllers\Vet\MedicalRecordController;
use App\Http\Controllers\Vet\PrescriptionController;
use App\Http\Controllers\Vet\VaccinationController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PublicBookingController;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Welcome'));

Route::get('/book', [PublicBookingController::class, 'create'])->name('book.create');
Route::post('/book', [PublicBookingController::class, 'store'])
    ->middleware('throttle:5,1')->name('book.store');

// Dashboard
Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])->name('dashboard');

// Profile
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// POS
Route::middleware(['auth', 'role:admin,receptionist'])
    ->prefix('pos')->name('pos.')->group(function () {
        Route::get('/', [AdminPosController::class, 'index'])->name('index');
        Route::get('/items/search', [AdminPosController::class, 'searchItems'])->name('items.search');
        Route::post('/checkout', [AdminPosController::class, 'checkout'])->name('checkout');
        Route::get('/receipt/{invoice}', [AdminPosController::class, 'receipt'])->name('receipt');
        Route::patch('/invoice/{invoice}/void', [AdminPosController::class, 'void'])->name('void');
        Route::get('/summary', [AdminPosController::class, 'summary'])->name('summary');
    });

// Admin
Route::middleware(['auth', 'role:admin'])
    ->prefix('admin')->name('admin.')->group(function () {
        Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');

        Route::resource('users', AdminUserController::class);

        Route::resource('inventory', AdminInventoryController::class);
        Route::post('inventory/{inventory}/adjust', [AdminInventoryController::class, 'adjust'])->name('inventory.adjust');
        Route::resource('suppliers', AdminSupplierController::class);
        Route::resource('purchase-orders', AdminPurchaseOrderController::class);
        Route::post('purchase-orders/{purchaseOrder}/receive', [AdminPurchaseOrderController::class, 'receive'])->name('purchase-orders.receive');

        Route::prefix('reports')->name('reports.')->group(function () {
            Route::get('/financial', [AdminReportController::class, 'financial'])->name('financial');
            Route::get('/appointments', [AdminReportController::class, 'appointments'])->name('appointments');
            Route::get('/inventory', [AdminReportController::class, 'inventory'])->name('inventory');
        });

        Route::get('/audit-logs', [AdminAuditLogController::class, 'index'])->name('audit-logs.index');
    });

// Vet records
Route::middleware(['auth', 'role:admin,vet'])
    ->prefix('vet')->name('vet.')->group(function () {
        Route::resource('medical-records', MedicalRecordController::class);
        Route::resource('diagnoses', DiagnosisController::class);
        Route::resource('prescriptions', PrescriptionController::class);
        Route::get('lab-results/{id}/file', [LabResultController::class, 'download'])->name('lab-results.file');
        Route::resource('lab-results', LabResultController::class);
        Route::resource('vaccinations', VaccinationController::class);
    });

// Clients, pets and appointments (including vets)
Route::middleware(['auth', 'role:admin,receptionist,assistant,vet'])
    ->prefix('clinic')->name('clinic.')->group(function () {
        Route::resource('clients', ClientController::class);
        Route::resource('clients.pets', PetController::class)->shallow();
        Route::resource('appointments', AppointmentController::class);
        Route::patch('appointments/{appointment}/status', [AppointmentController::class, 'updateStatus'])->name('appointments.status');
    });

// Front desk only
Route::middleware(['auth', 'role:admin,receptionist,assistant'])
    ->prefix('clinic')->name('clinic.')->group(function () {
        Route::resource('online-bookings', OnlineBookingController::class)->only(['index', 'show']);
        Route::patch('online-bookings/{onlineBooking}/approve', [OnlineBookingController::class, 'approve'])->name('online-bookings.approve');
        Route::patch('online-bookings/{onlineBooking}/reject', [OnlineBookingController::class, 'reject'])->name('online-bookings.reject');

        Route::resource('invoices', InvoiceController::class)->only(['index', 'show']);
        Route::resource('reminders', ReminderController::class)->only(['index', 'store', 'destroy']);

        Route::get('messages', [MessageController::class, 'index'])->name('messages.index');
        Route::get('messages/{client}', [MessageController::class, 'show'])->name('messages.show');
        Route::post('messages/{client}', [MessageController::class, 'send'])->name('messages.send');
    });

require __DIR__ . '/auth.php';