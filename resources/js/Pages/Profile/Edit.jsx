import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const input = 'mt-1 w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';

function Section({ title, text, form, fields, button, onSubmit, danger }) {
    return (
        <section className={`grid gap-6 rounded-2xl border bg-white p-6 md:grid-cols-3 dark:bg-[#11231A] ${danger ? 'border-red-200 dark:border-red-400/30' : 'border-gray-200 dark:border-[#24402D]'}`}>
            <div>
                <h3 className={`font-bold ${danger ? 'text-red-600 dark:text-red-300' : 'text-gray-900 dark:text-white'}`}>{title}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{text}</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="grid gap-4 sm:grid-cols-2 md:col-span-2">
                {fields.map(([name, label, type = 'text', autoComplete, wide]) => (
                    <label key={name} className={`text-sm font-semibold text-gray-700 dark:text-gray-200 ${wide ? 'sm:col-span-2' : ''}`}>
                        {label}
                        <input type={type} autoComplete={autoComplete} className={input} value={form.data[name]}
                            onChange={(e) => form.setData(name, e.target.value)} />
                        {form.errors[name] && <span className="font-normal text-red-600 dark:text-red-300">{form.errors[name]}</span>}
                    </label>
                ))}
                <div className="flex items-center justify-end gap-3 sm:col-span-2">
                    {form.recentlySuccessful && <span role="status" className="text-sm text-[#2D6A4F] dark:text-[#A8E800]">Saved</span>}
                    <button disabled={form.processing}
                        className={`rounded-full px-6 py-2 text-sm font-semibold text-white disabled:opacity-50 ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-[#2D6A4F] hover:bg-[#245740]'}`}>
                        {button}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default function Edit({ user }) {
    const info = useForm({ first_name: user.first_name, last_name: user.last_name, email: user.email, phone: user.phone ?? '' });
    const password = useForm({ current_password: '', password: '', password_confirmation: '' });
    const account = useForm({ password: '' });

    return (
        <AuthenticatedLayout>
            <Head title="My Profile" />
            <div className="mx-auto max-w-5xl space-y-4">
                <div className="flex items-center gap-4 pb-2">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-xl font-bold uppercase text-[#2D6A4F] dark:bg-[#A8E800]/10 dark:text-[#A8E800]">
                        {user.first_name?.[0]}{user.last_name?.[0]}
                    </span>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user.first_name} {user.last_name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                </div>

                <Section title="Profile information" text="Your name and contact details." form={info} button="Save changes"
                    fields={[
                        ['first_name', 'First name', 'text', 'given-name'],
                        ['last_name', 'Last name', 'text', 'family-name'],
                        ['email', 'Email', 'email', 'email'],
                        ['phone', 'Phone', 'tel', 'tel'],
                    ]}
                    onSubmit={() => info.patch(route('profile.update'), { preserveScroll: true })} />

                <Section title="Change password" text="Use a long password that you don’t use anywhere else." form={password} button="Update password"
                    fields={[
                        ['current_password', 'Current password', 'password', 'current-password', true],
                        ['password', 'New password', 'password', 'new-password'],
                        ['password_confirmation', 'Confirm new password', 'password', 'new-password'],
                    ]}
                    onSubmit={() => password.put(route('password.update'), {
                        errorBag: 'updatePassword', preserveScroll: true, onSuccess: () => password.reset(),
                    })} />

                <Section danger title="Delete account" text="You will be signed out and lose access to the system." form={account} button="Delete my account"
                    fields={[['password', 'Enter your password to confirm', 'password', 'current-password', true]]}
                    onSubmit={() => confirm('Delete your account?') && account.delete(route('profile.destroy'), { errorBag: 'userDeletion', preserveScroll: true })} />
            </div>
        </AuthenticatedLayout>
    );
}