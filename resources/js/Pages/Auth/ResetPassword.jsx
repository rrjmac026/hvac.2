import { useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Intro, Field, Button } from '../../Components/GuestForm';

export default function ResetPassword({ token, email }) {
    const form = useForm({ token, email: email ?? '', password: '', password_confirmation: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.store'));
    };

    return (
        <GuestLayout title="Reset Password">
            <Intro title="Set a new password" />
            <form onSubmit={submit}>
                <Field form={form} name="email" label="Email" type="email" autoComplete="username" />
                <Field form={form} name="password" label="New password" type="password" autoComplete="new-password" />
                <Field form={form} name="password_confirmation" label="Confirm password" type="password" autoComplete="new-password" />
                <Button form={form}>Reset password</Button>
            </form>
        </GuestLayout>
    );
}