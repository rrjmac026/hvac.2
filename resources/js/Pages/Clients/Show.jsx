import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const card = 'mb-4 rounded-xl bg-white p-4 text-sm shadow dark:bg-gray-800 dark:text-gray-200';
const link = 'text-green-700 dark:text-green-400';

export default function Show({ client }) {
    const { role } = usePage().props.auth.user;
    const name = `${client.first_name} ${client.last_name}`;
    const remove = (url) => confirm('Remove this record?') && router.delete(url);
    return (
        <AuthenticatedLayout>
            <Head title={name} />
            <Link href={route('clinic.clients.index')} className={`text-sm ${link}`}>← Back</Link>

            <div className={`${card} mt-3`}>
                <h2 className="text-xl font-bold">{name}</h2>
                <p>{[client.phone, client.email].filter(Boolean).join(' · ')}</p>
                <p>{[client.address, client.city].filter(Boolean).join(', ')}</p>
                {client.notes && <p className="mt-2 whitespace-pre-line">{client.notes}</p>}
                <div className="mt-3 flex gap-4">
                    <Link href={route('clinic.clients.edit', client.id)} className={link}>Edit</Link>
                    {role !== 'vet' && <Link href={route('clinic.messages.show', client.id)} className={link}>Message</Link>}
                    {role !== 'vet' && (
                        <button onClick={() => remove(route('clinic.clients.destroy', client.id))} className="text-red-600">Remove</button>
                    )}
                </div>
            </div>

            <div className="mb-2 flex justify-between">
                <h3 className="font-bold dark:text-gray-100">Pets</h3>
                <Link href={route('clinic.clients.pets.create', client.id)} className={`text-sm ${link}`}>+ Add pet</Link>
            </div>

            {client.pets.map((pet) => (
                <div key={pet.id} className={card}>
                    <p className="font-bold">{pet.name} {!pet.is_active && '(inactive)'}</p>
                    <p>{[pet.species, pet.breed, pet.gender, pet.color].filter(Boolean).join(' · ')}</p>
                    {pet.allergies && <p className="text-red-600">Allergies: {pet.allergies}</p>}
                    <div className="mt-2 flex gap-4">
                        <Link href={route('clinic.pets.edit', pet.id)} className={link}>Edit</Link>
                        {role !== 'vet' && (
                            <button onClick={() => remove(route('clinic.pets.destroy', pet.id))} className="text-red-600">Remove</button>
                        )}
                    </div>
                </div>
            ))}
            {!client.pets.length && <div className={card}>No pets yet.</div>}
        </AuthenticatedLayout>
    );
}