import RecordForm from '../../Components/RecordForm';

const fields = [
    ['first_name', 'First name'],
    ['last_name', 'Last name'],
    ['email', 'Email', 'email'],
    ['phone', 'Phone'],
    ['address', 'Address', 'textarea'],
    ['city', 'City'],
    ['notes', 'Notes', 'textarea'],
];

export default function Form({ client }) {
    return (
        <RecordForm
            title={client ? 'Edit Client' : 'Add Client'}
            fields={fields}
            record={client}
            url={client ? route('clinic.clients.update', client.id) : route('clinic.clients.store')}
            back={client ? route('clinic.clients.show', client.id) : route('clinic.clients.index')}
        />
    );
}