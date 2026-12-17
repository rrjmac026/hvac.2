import { usePage } from '@inertiajs/react';

const profile = ['Account', [['profile.edit', 'circle-user', 'My Profile', 'Account settings']]];

const admin = [
    ['Overview', [['admin.dashboard', 'gauge-high', 'Dashboard', 'System overview']]],
    ['Clinic', [
        ['clinic.appointments.index', 'calendar-check', 'Appointments', 'Schedule & walk-ins'],
        ['clinic.online-bookings.index', 'calendar-plus', 'Online Bookings', 'Pending approvals'],
        ['clinic.clients.index', 'paw', 'Clients & Pets', 'Owner & pet records'],
    ]],
    ['Medical', [
        ['vet.medical-records.index', 'notes-medical', 'Medical Records', 'Visit notes & history'],
        ['vet.diagnoses.index', 'stethoscope', 'Diagnoses', 'Conditions & treatment'],
        ['vet.prescriptions.index', 'pills', 'Prescriptions', 'Medications & dosages'],
        ['vet.vaccinations.index', 'syringe', 'Vaccinations', 'Vaccine tracking'],
        ['vet.lab-results.index', 'flask', 'Lab Results', 'Test results & files'],
    ]],
    ['Billing', [
        ['pos.index', 'cash-register', 'Point of Sale', 'Checkout & payments'],
        ['clinic.invoices.index', 'file-invoice-dollar', 'Invoices', 'Billing records'],
    ]],
    ['Inventory', [
        ['admin.inventory.index', 'box-open', 'Inventory', 'Stock & supplies'],
        ['admin.suppliers.index', 'truck', 'Suppliers', 'Vendor management'],
        ['admin.purchase-orders.index', 'cart-flatbed', 'Purchase Orders', 'Restock & receiving'],
    ]],
    ['Reports', [
        ['admin.reports.financial', 'chart-line', 'Financial', 'Revenue & payments'],
        ['admin.reports.appointments', 'chart-bar', 'Appointments', 'Visit trends & stats'],
        ['admin.reports.inventory', 'chart-pie', 'Inventory Report', 'Stock movements'],
    ]],
    ['Communication', [
        ['clinic.messages.index', 'comment-medical', 'Messages', 'Client communications'],
        ['clinic.reminders.index', 'bell', 'Reminders', 'SMS & email alerts'],
    ]],
    ['System', [
        ['admin.users.index', 'user-gear', 'Staff Accounts', 'Manage users & roles'],
        ['admin.audit-logs.index', 'clock-rotate-left', 'Audit Logs', 'Activity history'],
    ]],
    profile,
];

const receptionist = [
    ['Overview', [['dashboard', 'gauge-high', 'Dashboard', 'Today at a glance']]],
    ['Front Desk', [
        ['clinic.appointments.index', 'calendar-check', 'Appointments', 'Schedule & walk-ins'],
        ['clinic.online-bookings.index', 'calendar-plus', 'Online Bookings', 'Pending approvals'],
        ['clinic.clients.index', 'users', 'Clients', 'Owner & pet records'],
    ]],
    ['Billing', [
        ['pos.index', 'cash-register', 'Point of Sale', 'Process payments'],
        ['clinic.invoices.index', 'file-invoice-dollar', 'Invoices', 'Billing history'],
    ]],
    ['Communication', [
        ['clinic.messages.index', 'comment-medical', 'Messages', 'Chat with clients'],
        ['clinic.reminders.index', 'bell', 'Reminders', 'Upcoming notifications'],
    ]],
    profile,
];

const vet = [
    ['Overview', [['dashboard', 'gauge-high', 'Dashboard', 'Your schedule today']]],
    ['Schedule', [['clinic.appointments.index', 'calendar-check', 'Appointments', "Today's visits"]]],
    ['Medical', [
        ['vet.medical-records.index', 'notes-medical', 'Medical Records', 'Visit notes & history'],
        ['vet.diagnoses.index', 'stethoscope', 'Diagnoses', 'Conditions & treatment plans'],
        ['vet.prescriptions.index', 'pills', 'Prescriptions', 'Medications & dosages'],
        ['vet.vaccinations.index', 'syringe', 'Vaccinations', 'Vaccine tracking'],
        ['vet.lab-results.index', 'flask', 'Lab Results', 'Test results & files'],
    ]],
    ['Patients', [['clinic.clients.index', 'paw', 'Clients & Pets', 'Patient records']]],
    profile,
];

const menus = { admin, vet, receptionist, assistant: receptionist };

export default function Sidebar({ open, onClose }) {
    const { auth, lowStockCount } = usePage().props;

    return (
        <>
            {open && <div className="sidebar-backdrop lg:hidden" onClick={onClose} />}
            <aside className="sidebar-shell" style={{ transform: open ? 'none' : 'translateX(-100%)' }}>
                <div className="sidebar-header">
                    <div className="sidebar-brand">
                        <div className="sidebar-brand-dot" />
                        <span className="sidebar-brand-label">Navigation</span>
                    </div>
                </div>
                <nav className="sidebar-nav">
                    {(menus[auth.user.role] ?? admin).map(([section, links]) => (
                        <div key={section}>
                            <div className="nav-section-label">{section}</div>
                            {links.filter(([name]) => !(auth.user.role === 'assistant' && name === 'pos.index'))
                                .map(([name, icon, label, sub]) => (
                                <a key={name} href={route(name)}
                                    className={`nav-link ${route().current(name.replace('.index', '.*')) ? 'active' : ''}`}>
                                    <div className="nav-link-icon"><i className={`fas fa-${icon}`} /></div>
                                    <div className="nav-link-text">
                                        <span className="nav-link-label">{label}</span>
                                        <span className="nav-link-sub">{sub}</span>
                                    </div>
                                    {name === 'admin.inventory.index' && lowStockCount > 0 && (
                                        <span className="nav-badge orange">{lowStockCount}</span>
                                    )}
                                </a>
                            ))}
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}