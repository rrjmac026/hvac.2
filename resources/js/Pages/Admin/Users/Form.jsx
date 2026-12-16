import ResourceForm from '../../../Components/ResourceForm';

const roles = [['admin', 'Admin'], ['vet', 'Veterinarian'], ['assistant', 'Assistant'], ['receptionist', 'Receptionist']];

const fields = [
    ['first_name', 'First Name'],
    ['last_name', 'Last Name'],
    ['email', 'Email', 'email'],
    ['phone', 'Phone'],
    ['role', 'Role', 'select', roles, 'receptionist'],
    ['password', 'Password', 'password'],
    ['password_confirmation', 'Confirm Password', 'password'],
    ['photo_path', 'Photo', 'file'],
    ['is_active', 'Active', 'checkbox', null, true],
];

export default function Form({ user }) {
    return <ResourceForm title={user ? 'Edit Staff' : 'Add Staff'} resource="users" record={user} fields={fields} />;
}