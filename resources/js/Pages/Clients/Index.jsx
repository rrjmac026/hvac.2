import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

export default function Index({ clients, filters }) {
    const [search, setSearch] = useState(filters.search ?? '');

    const submit = (e) => {
        e.preventDefault();
        router.get(route('clinic.clients.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Clients" />
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Clients & Pets</h2>
                <Link href={route('clinic.clients.create')} className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">+ Add</Link>
            </div>

            <form onSubmit={submit} className="mb-4 flex gap-2">
                <input className="rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                    placeholder="Name, phone or pet..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Search</button>
            </form>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {clients.data.map((c) => (
                    <Link key={c.id} href={route('clinic.clients.show', c.id)}
                        className="flex justify-between border-b border-gray-100 p-4 text-sm dark:border-gray-700">
                        <span>{c.first_name} {c.last_name} {c.phone && `· ${c.phone}`}</span>
                        <span>Pets: {c.pets_count}</span>
                    </Link>
                ))}
                {!clients.data.length && <p className="p-8 text-center">No clients found.</p>}
            </div>

            <Pagination links={clients.links} />
        </AuthenticatedLayout>
    );
}