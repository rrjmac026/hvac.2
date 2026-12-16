import { Link, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Field, Button } from '../../Components/Form';

export default function Login({ status }) {
    const form = useForm({ email: '', password: '', remember: false });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('login'), { onFinish: () => form.reset('password') });
    };

    return (
        <GuestLayout title="Log in">
            {status && <p className="mb-4 text-sm text-green-600">{status}</p>}
            <form onSubmit={submit}>
                <Field form={form} name="email" label="Email" type="email" autoFocus autoComplete="username" />
                <Field form={form} name="password" label="Password" type="password" autoComplete="current-password" />
                <label className="mb-4 flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={form.data.remember}
                        onChange={(e) => form.setData('remember', e.target.checked)} />
                    Remember me
                </label>
                <div className="flex items-center justify-end gap-3">
                    <Link href={route('password.request')} className="text-sm underline">Forgot your password?</Link>
                    <Button form={form}>Log in</Button>
                </div>
            </form>
        </GuestLayout>
    );
}