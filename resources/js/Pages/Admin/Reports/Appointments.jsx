import Report, { Table } from '../../../Components/Report';

export default function Appointments({ from, to, summary, appointments, byHour }) {
    const stats = Object.entries(summary).map(([key, value]) => [key.replace('_', ' '), value]);

    return (
        <Report title="Appointment Report" routeName="admin.reports.appointments" from={from} to={to} stats={stats}>
            <Table title="Busiest Hours" headers={['Hour', 'Appointments']}
                rows={byHour.map((h) => [h.hour, h.count])} />
            <Table title="Appointments" headers={['Schedule', 'Pet', 'Client', 'Staff', 'Status']}
                rows={appointments.map((a) => [a.schedule, a.pet, a.client, a.staff, a.status])} />
        </Report>
    );
}