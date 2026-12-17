import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

export default function Index({ records, filters, title, resource }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const base = `vet.${resource}`;

    const submit = (e) => {
        e.preventDefault();
        router.get(route(`${base}.index`), { search }, { preserveState: true });
    };
    const remove = (id) => confirm('Remove this record?') && router.delete(route(`${base}.destroy`, id));

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">{title}</h2>
                <Link href={route(`${base}.create`)} className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">+ Add</Link>
            </div>

            <form onSubmit={submit} className="mb-4 flex gap-2">
                <input className="rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                    placeholder="Pet name..." value={search} onChange={(e) => setSearch(e.target.value)} />
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Search</button>
            </form>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {records.data.map((r) => (
                    <div key={r.id} className="flex justify-between gap-3 border-b border-gray-100 p-4 text-sm dark:border-gray-700">
                        <div>
                            <p className="font-semibold">{r.pet} ({r.owner})</p>
                            <p>{r.main}</p>
                            <p className="text-xs opacity-60">{r.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            {r.can_modify && (
                                <>
                                    <Link href={route(`${base}.edit`, r.id)} className="text-green-700 dark:text-green-400">Edit</Link>
                                    <button onClick={() => remove(r.id)} className="text-red-600">Remove</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
                {!records.data.length && <p className="p-8 text-center">No records found.</p>}
            </div>

            <Pagination links={records.links} />
        </AuthenticatedLayout>
    );
}