import { useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Field, Button } from '../../Components/Form';

export default function ResetPassword({ token, email }) {
    const form = useForm({ token, email: email ?? '', password: '', password_confirmation: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.store'));
    };

    return (
        <GuestLayout title="Reset Password">
            <form onSubmit={submit}>
                <Field form={form} name="email" label="Email" type="email" />
                <Field form={form} name="password" label="Password" type="password" autoComplete="new-password" />
                <Field form={form} name="password_confirmation" label="Confirm Password" type="password" autoComplete="new-password" />
                <Button form={form}>Reset Password</Button>
            </form>
        </GuestLayout>
    );
}