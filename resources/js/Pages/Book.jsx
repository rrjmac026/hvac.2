import { Head, Link, useForm } from '@inertiajs/react';

const fields = [
    ['first_name', 'First name', 'text', true],
    ['last_name', 'Last name', 'text', true],
    ['phone', 'Phone', 'tel', true],
    ['email', 'Email', 'email', false],
    ['pet_name', "Pet's name", 'text', true],
    ['species', 'Species (dog, cat...)', 'text', true],
    ['preferred_date', 'Preferred date', 'date', true],
    ['preferred_time', 'Preferred time', 'time', false],
];

const input = 'mt-1 w-full rounded-md border-gray-300 text-sm';

export default function Book() {
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        ...Object.fromEntries(fields.map(([name]) => [name, ''])),
        reason: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('book.store'), { onSuccess: () => reset() });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <Head title="Book an Appointment" />
            <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
                <Link href="/" className="text-sm text-green-700">← Home</Link>
                <h1 className="my-3 text-2xl font-bold text-[#1B4332]">Book an Appointment</h1>

                {wasSuccessful && (
                    <p className="mb-3 rounded bg-green-100 p-3 text-sm text-green-800">
                        Request sent. We will contact you to confirm.
                    </p>
                )}

                <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
                    {fields.map(([name, label, type, required]) => (
                        <label key={name} className="text-sm">
                            {label}
                            <input type={type} required={required} className={input} value={data[name]}
                                onChange={(e) => setData(name, e.target.value)} />
                            {errors[name] && <span className="text-red-600">{errors[name]}</span>}
                        </label>
                    ))}
                    <label className="text-sm sm:col-span-2">
                        Reason for visit
                        <textarea className={input} value={data.reason}
                            onChange={(e) => setData('reason', e.target.value)} />
                        {errors.reason && <span className="text-red-600">{errors.reason}</span>}
                    </label>
                    <button disabled={processing}
                        className="rounded-full bg-[#1B4332] py-2 font-bold text-[#A8E800] sm:col-span-2">
                        Send request
                    </button>
                </form>
            </div>
        </div>
    );
}