import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

export const card = 'mb-4 rounded-xl bg-white p-4 text-sm shadow dark:bg-gray-800 dark:text-gray-200';
export const link = 'text-green-700 dark:text-green-400';

export default function Details({ title, back, edit, rows, children }) {
    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mb-3 flex justify-between text-sm">
                <Link href={back} className={link}>← Back</Link>
                <Link href={edit} className={link}>Edit</Link>
            </div>

            <div className={card}>
                <h2 className="mb-2 text-xl font-bold">{title}</h2>
                {rows.map(([label, value]) => (
                    <p key={label} className="whitespace-pre-line py-1">
                        <span className="font-semibold">{label}:</span> {value ?? '—'}
                    </p>
                ))}
            </div>

            {children}
        </AuthenticatedLayout>
    );
}