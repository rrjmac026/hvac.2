import { Head } from '@inertiajs/react';

export default function GuestLayout({ title, children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#EEF4EF] px-4 py-8 dark:bg-[#0B1A10]">
            <Head title={title} />
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-[#24402D] dark:bg-[#11231A]">
                <div className="flex flex-col items-center gap-3 bg-[#1B4332] px-6 py-6 text-center">
                    <a href="/" className="rounded-full bg-white p-1">
                        <img src="/assets/app_logo.png" alt="Home" className="h-20 w-20 rounded-full object-contain" />
                    </a>
                    <h1 className="text-xl font-bold text-white">Highland Vets Animal Clinic</h1>
                </div>
                <div className="p-6 text-gray-700 dark:text-gray-200">
                    {children}
                </div>
            </div>
        </div>
    );
}