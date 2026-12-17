import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

const card = 'mb-4 rounded-xl bg-white p-5 shadow dark:bg-gray-800 dark:text-gray-200';
export const peso = (n) => `₱${Number(n ?? 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

export function Table({ title, headers, rows }) {
    return (
        <div className={`${card} overflow-x-auto`}>
            <h3 className="mb-2 font-bold">{title}</h3>
            <table className="w-full text-left text-sm">
                <thead>
                    <tr>{headers.map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                            {row.map((cell, n) => <td key={n} className="p-2">{cell ?? '—'}</td>)}
                        </tr>
                    ))}
                    {!rows.length && <tr><td colSpan={headers.length} className="p-4 text-center text-gray-500">No data.</td></tr>}
                </tbody>
            </table>
        </div>
    );
}

export function BarChart({ title, data, format = (v) => v }) {
    const max = Math.max(...data.map(([, value]) => Number(value)), 1);

    return (
        <div className={card}>
            <h3 className="mb-2 font-bold">{title}</h3>
            {data.map(([label, value]) => (
                <div key={label} className="mb-2 text-sm">
                    <div className="flex justify-between gap-2">
                        <span>{label}</span>
                        <span className="font-semibold">{format(value)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-700">
                        <div className="h-2 rounded-full bg-[#52B788]" style={{ width: `${(Number(value) / max) * 100}%` }} />
                    </div>
                </div>
            ))}
            {!data.length && <p className="text-sm text-gray-500">No data.</p>}
        </div>
    );
}

export default function Report({ title, routeName, from, to, stats = [], children }) {
    const [range, setRange] = useState({ from, to });
    const submit = (e) => {
        e.preventDefault();
        router.get(route(routeName), range);
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">{title}</h2>
            <form onSubmit={submit} className="mb-4 flex flex-wrap gap-2">
                {['from', 'to'].map((key) => (
                    <input key={key} type="date" value={range[key]}
                        onChange={(e) => setRange({ ...range, [key]: e.target.value })}
                        className="rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                ))}
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Apply</button>
            </form>
            <div className="grid grid-cols-2 gap-x-4 lg:grid-cols-5">
                {stats.map(([label, value]) => (
                    <div key={label} className={card}>
                        <p className="text-xl font-black">{value}</p>
                        <p className="text-xs uppercase text-gray-500">{label}</p>
                    </div>
                ))}
            </div>
            {children}
        </AuthenticatedLayout>
    );
}