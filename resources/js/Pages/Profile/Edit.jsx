import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const input = 'mt-1 w-full rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900';

function Section({ title, form, fields, button, onSubmit }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
            className="mb-4 max-w-xl space-y-3 rounded-xl bg-white p-4 shadow dark:bg-gray-800 dark:text-gray-200">
            <h3 className="font-bold">{title}</h3>
            {fields.map(([name, label, type = 'text']) => (
                <label key={name} className="block text-sm">{label}
                    <input type={type} className={input} value={form.data[name]}
                        onChange={(e) => form.setData(name, e.target.value)} />
                    {form.errors[name] && <span className="text-red-600">{form.errors[name]}</span>}
                </label>
            ))}
            <button disabled={form.processing} className="rounded-md bg-[#2D6A4F] px-5 py-2 text-sm text-white">{button}</button>
            {form.recentlySuccessful && <span className="ml-3 text-sm">Saved.</span>}
        </form>
    );
}

export default function Edit({ user }) {
    const info = useForm({ first_name: user.first_name, last_name: user.last_name, email: user.email, phone: user.phone ?? '' });
    const password = useForm({ current_password: '', password: '', password_confirmation: '' });
    const account = useForm({ password: '' });

    return (
        <AuthenticatedLayout>
            <Head title="My Profile" />
            <Section title="Profile information" form={info} button="Save"
                fields={[['first_name', 'First name'], ['last_name', 'Last name'], ['email', 'Email', 'email'], ['phone', 'Phone']]}
                onSubmit={() => info.patch(route('profile.update'), { preserveScroll: true })} />

            <Section title="Change password" form={password} button="Update password"
                fields={[['current_password', 'Current password', 'password'], ['password', 'New password', 'password'], ['password_confirmation', 'Confirm password', 'password']]}
                onSubmit={() => password.put(route('password.update'), {
                    errorBag: 'updatePassword', preserveScroll: true, onSuccess: () => password.reset(),
                })} />

            <Section title="Delete account" form={account} button="Delete my account"
                fields={[['password', 'Enter your password to confirm', 'password']]}
                onSubmit={() => confirm('Delete your account?') && account.delete(route('profile.destroy'), { errorBag: 'userDeletion' })} />
        </AuthenticatedLayout>
    );
}