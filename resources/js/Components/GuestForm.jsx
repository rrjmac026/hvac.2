export const link = 'text-sm font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';
export const success = 'mb-4 rounded-lg bg-green-100 p-3 text-sm text-green-900 dark:bg-[#24400F] dark:text-[#E4FF9E]';

export function Intro({ title, children }) {
    return (
        <div className="mb-4">
            <h2 className="text-lg font-bold">{title}</h2>
            {children && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{children}</p>}
        </div>
    );
}

export function Field({ form, name, label, ...props }) {
    return (
        <label className="mb-4 block text-sm font-semibold">
            {label}
            <input required {...props} value={form.data[name]} onChange={(e) => form.setData(name, e.target.value)}
                className="mt-1 w-full rounded-lg border-gray-300 py-2.5 text-sm font-normal text-gray-900 focus:border-[#2D6A4F] focus:ring-[#2D6A4F] dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white" />
            {form.errors[name] && <span role="alert" className="mt-1 block text-red-600 dark:text-red-300">{form.errors[name]}</span>}
        </label>
    );
}

export function Button({ form, children }) {
    return (
        <button disabled={form.processing}
            className="w-full rounded-full bg-[#2D6A4F] py-3 text-sm font-bold text-white hover:bg-[#245740] disabled:opacity-50">
            {form.processing ? 'Please wait...' : children}
        </button>
    );
}