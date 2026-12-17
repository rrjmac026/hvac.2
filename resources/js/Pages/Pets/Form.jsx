import RecordForm from '../../Components/RecordForm';

const fields = [
    ['name', 'Name'],
    ['species', 'Species'],
    ['breed', 'Breed'],
    ['gender', 'Gender', 'select', ['male', 'female', 'unknown']],
    ['date_of_birth', 'Date of birth', 'date'],
    ['weight', 'Weight (kg)', 'number'],
    ['color', 'Color'],
    ['microchip_number', 'Microchip number'],
    ['allergies', 'Allergies', 'textarea'],
    ['notes', 'Notes', 'textarea'],
    ['is_active', 'Active', 'checkbox'],
];

export default function Form({ client, pet }) {
    return (
        <RecordForm
            title={pet ? `Edit ${pet.name}` : `Add Pet for ${client.first_name}`}
            fields={fields}
            record={pet}
            url={pet ? route('clinic.pets.update', pet.id) : route('clinic.clients.pets.store', client.id)}
            back={route('clinic.clients.show', client.id)}
        />
    );
}