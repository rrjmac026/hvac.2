import Details from '../../../Components/Details';

export default function Show({ user }) {
    return (
        <Details
            title={`${user.first_name} ${user.last_name}`}
            back={route('admin.users.index')}
            edit={route('admin.users.edit', user.id)}
            rows={[
                ['Email', user.email],
                ['Phone', user.phone],
                ['Role', user.role],
                ['Status', user.is_active ? 'Active' : 'Inactive'],
                ['Appointments', user.appointments_count],
                ['Medical records', user.medical_records_count],
                ['Prescriptions', user.prescriptions_count],
            ]}
        />
    );
}