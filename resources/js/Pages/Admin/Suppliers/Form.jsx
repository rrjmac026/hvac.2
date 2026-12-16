import ResourceForm from '../../../Components/ResourceForm';

const fields = [
    ['name', 'Supplier Name'],
    ['contact_person', 'Contact Person'],
    ['email', 'Email', 'email'],
    ['phone', 'Phone'],
    ['address', 'Address', 'textarea'],
    ['notes', 'Notes', 'textarea'],
    ['is_active', 'Active', 'checkbox', null, true],
];

export default function Form({ supplier }) {
    return <ResourceForm title={supplier ? 'Edit Supplier' : 'Add Supplier'} resource="suppliers" record={supplier} fields={fields} />;
}