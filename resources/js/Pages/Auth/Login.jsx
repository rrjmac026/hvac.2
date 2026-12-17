import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';

const input = 'mt-1 w-full rounded-lg border-gray-300 py-2.5 text-sm text-gray-900 focus:border-[#2D6A4F] focus:ring-[#2D6A4F] dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';
const link = 'font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';
const errorText = 'mt-1 block text-red-600 dark:text-red-300';

export default function Login({ status }) {
    const form = useForm({ email: '', password: '', remember: false });
    const [show, setShow] = useState(false);
    const submit = (e) => {
        e.preventDefault();
        form.post(route('login'), { onFinish: () => form.reset('password') });
    };

    return (
        <GuestLayout title="Log in">
            {status && (
                <p role="status" className="mb-4 rounded-lg bg-green-100 p-3 text-sm text-green-900 dark:bg-[#24400F] dark:text-[#E4FF9E]">{status}</p>
            )}

            <form onSubmit={submit} className="space-y-4 text-sm">
                <label className="block font-semibold">
                    Email
                    <input type="email" required autoFocus autoComplete="username" className={input}
                        value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                    {form.errors.email && <span role="alert" className={errorText}>{form.errors.email}</span>}
                </label>

                <div>
                    <div className="flex justify-between">
                        <label htmlFor="password" className="font-semibold">Password</label>
                        <button type="button" onClick={() => setShow(!show)} className={link}>
                            {show ? 'Hide' : 'Show'}
                        </button>
                    </div>
                    <input id="password" type={show ? 'text' : 'password'} required autoComplete="current-password" className={input}
                        value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
                    {form.errors.password && <span role="alert" className={errorText}>{form.errors.password}</span>}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                            checked={form.data.remember} onChange={(e) => form.setData('remember', e.target.checked)} />
                        Remember me
                    </label>
                    <Link href={route('password.request')} className={link}>Forgot password?</Link>
                </div>

                <button disabled={form.processing}
                    className="w-full rounded-full bg-[#2D6A4F] py-3 font-bold text-white hover:bg-[#245740] disabled:opacity-50">
                    {form.processing ? 'Logging in...' : 'Log in'}
                </button>
            </form>
        </GuestLayout>
    );
}