import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const muted = 'text-gray-500 dark:text-gray-400';
const button = 'rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740]';

export default function Index({ clients, filters }) {
    const [search, setSearch] = useState(filters.search ?? '');

    const submit = (e) => {
        e.preventDefault();
        router.get(route('clinic.clients.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Clients" />
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Clients and pets</h2>
                    <p className={`text-sm ${muted}`}>Owner and patient records</p>
                </div>
                <Link href={route('clinic.clients.create')} className={button}>Add client</Link>
            </div>

            <form onSubmit={submit} className="mb-4 flex gap-2">
                <input className="w-full max-w-md rounded-full border-gray-300 px-5 text-sm dark:border-[#24402D] dark:bg-[#11231A] dark:text-white"
                    placeholder="Search name, phone or pet" value={search} onChange={(e) => setSearch(e.target.value)} />
                <button className={button}>Search</button>
            </form>

            <div className={`${panel} overflow-hidden`}>
                {clients.data.map((c) => (
                    <Link key={c.id} href={route('clinic.clients.show', c.id)}
                        className="flex items-center gap-4 border-b border-gray-100 px-5 py-4 text-sm last:border-0 hover:bg-gray-50 dark:border-[#1D3325] dark:hover:bg-white/5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 font-bold uppercase text-[#2D6A4F] dark:bg-[#A8E800]/10 dark:text-[#A8E800]">
                            {c.first_name?.[0]}{c.last_name?.[0]}
                        </span>
                        <span className="flex-1">
                            <span className="block font-semibold text-gray-900 dark:text-white">{c.first_name} {c.last_name}</span>
                            <span className={muted}>{c.phone || c.email || 'No contact details'}</span>
                        </span>
                        <span className={muted}>{c.pets_count} {c.pets_count === 1 ? 'pet' : 'pets'}</span>
                        <i className={`fas fa-chevron-right ${muted}`} />
                    </Link>
                ))}
                {!clients.data.length && <p className={`p-12 text-center ${muted}`}>No clients found.</p>}
            </div>

            <Pagination links={clients.links} />
        </AuthenticatedLayout>
    );
}