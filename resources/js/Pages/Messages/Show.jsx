import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

export default function Show({ client, messages }) {
    const { data, setData, post, processing, errors, reset } = useForm({ body: '' });
    const name = `${client.first_name} ${client.last_name}`;

    const send = (e) => {
        e.preventDefault();
        post(route('clinic.messages.send', client.id), { onSuccess: () => reset() });
    };

    return (
        <AuthenticatedLayout>
            <Head title={name} />
            <Link href={route('clinic.messages.index')} className="text-sm text-green-700 dark:text-green-400">← Back</Link>
            <h2 className="my-3 text-xl font-bold text-[#1B4332] dark:text-[#A8E800]">{name}</h2>

            <div className="space-y-2 rounded-xl bg-white p-4 shadow dark:bg-gray-800">
                {messages.map((m) => (
                    <div key={m.id} className={`flex ${m.sender_type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-xl px-3 py-2 text-sm ${m.sender_type === 'user' ? 'bg-[#1B4332] text-white' : 'bg-gray-100 dark:bg-gray-700 dark:text-gray-100'}`}>
                            <p className="whitespace-pre-line">{m.body}</p>
                            <p className="mt-1 text-xs opacity-60">{new Date(m.created_at).toLocaleString()}</p>
                        </div>
                    </div>
                ))}
                {!messages.length && <p className="text-center text-sm dark:text-gray-300">No messages yet.</p>}
            </div>

            <form onSubmit={send} className="mt-3 flex gap-2">
                <textarea rows="2" value={data.body} onChange={(e) => setData('body', e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                <button disabled={processing} className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Send</button>
            </form>
            {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}
        </AuthenticatedLayout>
    );
}