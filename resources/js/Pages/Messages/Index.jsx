import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

export default function Index({ clients, filters }) {
    const [search, setSearch] = useState(filters.search ?? '');

    const submit = (e) => {
        e.preventDefault();
        router.get(route('clinic.messages.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Messages" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Messages</h2>

            <form onSubmit={submit} className="mb-4 flex gap-2">
                <input className="rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                    placeholder="Search client..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Search</button>
            </form>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {clients.data.map((c) => (
                    <Link key={c.id} href={route('clinic.messages.show', c.id)}
                        className="flex justify-between border-b border-gray-100 p-4 dark:border-gray-700">
                        <span>{c.first_name} {c.last_name}</span>
                        {c.unread_count > 0 && (
                            <span className="rounded-full bg-orange-500 px-2 text-xs font-bold text-white">{c.unread_count}</span>
                        )}
                    </Link>
                ))}
                {!clients.data.length && <p className="p-8 text-center">No clients found.</p>}
            </div>

            <Pagination links={clients.links} />
        </AuthenticatedLayout>
    );
}