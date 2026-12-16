import { Head } from '@inertiajs/react';

export default function GuestLayout({ title, children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 dark:bg-gray-900">
            <Head title={title} />
            <a href="/"><img src="/assets/app_logo.png" alt="Highland Vets" className="h-20 w-20 object-contain" /></a>
            <div className="mt-6 w-full max-w-md rounded-lg bg-white px-6 py-4 text-gray-700 shadow-md dark:bg-gray-800 dark:text-gray-300">
                {children}
            </div>
        </div>
    );
}