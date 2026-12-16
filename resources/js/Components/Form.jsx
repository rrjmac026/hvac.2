export function Field({ form, name, label, ...props }) {
    return (
        <label className="mb-4 block text-sm">
            {label}
            <input
                name={name}
                value={form.data[name]}
                onChange={(e) => form.setData(name, e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-900"
                required
                {...props}
            />
            {form.errors[name] && <span className="mt-1 block text-red-600">{form.errors[name]}</span>}
        </label>
    );
}

export function Button({ form, children }) {
    return (
        <button disabled={form.processing} className="rounded-md bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {children}
        </button>
    );
}