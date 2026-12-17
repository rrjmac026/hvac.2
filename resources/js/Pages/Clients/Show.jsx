import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const panel = 'rounded-2xl border border-gray-200 bg-white p-5 text-sm dark:border-[#24402D] dark:bg-[#11231A]';
const muted = 'text-gray-500 dark:text-gray-400';
const strong = 'font-bold text-gray-900 dark:text-white';
const link = 'font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';
const danger = 'font-semibold text-red-600 hover:underline dark:text-red-300';

export default function Show({ client }) {
    const { role } = usePage().props.auth.user;
    const name = `${client.first_name} ${client.last_name}`;
    const remove = (url) => confirm('Remove this record?') && router.delete(url);

    return (
        <AuthenticatedLayout>
            <Head title={name} />
            <Link href={route('clinic.clients.index')} className={`text-sm ${link}`}>← Back to clients</Link>

            <div className="mt-4 grid items-start gap-4 lg:grid-cols-3">
                <div className={panel}>
                    <h2 className={`text-2xl ${strong}`}>{name}</h2>
                    <dl className="mt-4 space-y-3">
                        {[
                            ['Phone', client.phone],
                            ['Email', client.email],
                            ['Address', [client.address, client.city].filter(Boolean).join(', ')],
                            ['Notes', client.notes],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt className={muted}>{label}</dt>
                                <dd className="whitespace-pre-line break-words text-gray-900 dark:text-gray-100">{value || '—'}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-5 flex gap-4 border-t border-gray-200 pt-4 dark:border-[#24402D]">
                        <Link href={route('clinic.clients.edit', client.id)} className={link}>Edit</Link>
                        {role !== 'vet' && <Link href={route('clinic.messages.show', client.id)} className={link}>Message</Link>}
                        {role !== 'vet' && (
                            <button onClick={() => remove(route('clinic.clients.destroy', client.id))} className={`ml-auto ${danger}`}>Remove</button>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className={`text-lg ${strong}`}>Pets</h3>
                        <Link href={route('clinic.clients.pets.create', client.id)}
                            className="rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740]">
                            Add pet
                        </Link>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {client.pets.map((pet) => (
                            <div key={pet.id} className={panel}>
                                <p className={`text-lg ${strong}`}>{pet.name} {!pet.is_active && <span className={`text-sm ${muted}`}>(inactive)</span>}</p>
                                <p className={`capitalize ${muted}`}>{[pet.species, pet.breed, pet.gender, pet.color].filter(Boolean).join(' · ')}</p>
                                {pet.allergies && (
                                    <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-red-700 dark:bg-red-400/10 dark:text-red-300">
                                        Allergies: {pet.allergies}
                                    </p>
                                )}
                                <div className="mt-4 flex justify-between">
                                    <Link href={route('clinic.pets.edit', pet.id)} className={link}>Edit</Link>
                                    {role !== 'vet' && (
                                        <button onClick={() => remove(route('clinic.pets.destroy', pet.id))} className={danger}>Remove</button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    {!client.pets.length && <div className={`${panel} py-10 text-center ${muted}`}>No pets yet.</div>}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}