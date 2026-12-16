import { useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Field, Button } from '../../Components/Form';

export default function ForgotPassword({ status }) {
    const form = useForm({ email: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.email'));
    };

    return (
        <GuestLayout title="Forgot Password">
            <p className="mb-4 text-sm">Enter your email and we'll send you a password reset link.</p>
            {status && <p className="mb-4 text-sm text-green-600">{status}</p>}
            <form onSubmit={submit}>
                <Field form={form} name="email" label="Email" type="email" autoFocus />
                <Button form={form}>Email Password Reset Link</Button>
            </form>
        </GuestLayout>
    );
}