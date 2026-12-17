import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import { peso } from '../../Components/Report';

const panel = 'rounded-2xl border border-gray-200 bg-white text-gray-900 dark:border-[#24402D] dark:bg-[#11231A] dark:text-gray-100';
const input = 'w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';
const muted = 'text-gray-500 dark:text-gray-400';
const chip = (on) => `rounded-full px-4 py-2 text-sm font-semibold ${on
    ? 'bg-[#2D6A4F] text-white'
    : 'border border-gray-300 text-gray-700 dark:border-[#24402D] dark:text-gray-200'}`;
const step = 'h-8 w-8 rounded-full border border-gray-300 dark:border-[#24402D]';
const empty = { client_id: '', discount: '', tax: '', payment_method: 'cash', amount_tendered: '', reference_number: '' };
const methods = { cash: 'Cash', card: 'Card', gcash: 'GCash', maya: 'Maya', online: 'Online' };

export default function Index({ items, clients }) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [cart, setCart] = useState([]);
    const [data, setData] = useState(empty);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [done, setDone] = useState(null);

    const set = (key) => (e) => setData({ ...data, [key]: e.target.value });
    const subtotal = cart.reduce((sum, l) => sum + l.quantity * l.unit_price, 0);
    const total = subtotal - Number(data.discount) + Number(data.tax);
    const change = Number(data.amount_tendered) - total;
    const term = search.toLowerCase();
    const shown = items.filter((i) =>
        `${i.name} ${i.sku ?? ''}`.toLowerCase().includes(term) &&
        (filter === 'all' || (filter === 'service') === (i.type === 'service')));

    const add = (item) => {
        setDone(null);
        setCart((current) => current.some((l) => l.inventory_item_id === item.id)
            ? current.map((l) => (l.inventory_item_id === item.id ? { ...l, quantity: Number(l.quantity) + 1 } : l))
            : [...current, { inventory_item_id: item.id, description: item.name, quantity: 1, unit_price: Number(item.selling_price) }]);
    };
    const setQuantity = (index, quantity) =>
        setCart(cart.map((l, n) => (n === index ? { ...l, quantity } : l)));

    const checkout = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            const res = await axios.post(route('pos.checkout'), {
                ...data,
                client_id: data.client_id || null,
                discount: data.discount || 0,
                tax: data.tax || 0,
                amount_tendered: data.payment_method === 'cash' ? data.amount_tendered : null,
                items: cart,
            });
            setDone(res.data);
            setCart([]);
            setData(empty);
            router.reload();
        } catch (err) {
            setError(err.response?.data?.message ?? 'Checkout failed.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Point of Sale" />
            <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Point of sale</h2>

            {done && (
                <div role="status" className="mb-4 flex flex-wrap justify-between gap-3 rounded-2xl bg-green-100 p-4 text-green-900 dark:bg-[#24400F] dark:text-[#E4FF9E]">
                    <span>{done.invoice_number} saved. Change: <b>{peso(done.change)}</b></span>
                    <Link href={route('pos.receipt', done.invoice.id)} className="font-semibold underline">View receipt</Link>
                </div>
            )}

            <div className="grid items-start gap-4 xl:grid-cols-5">
                <div className="xl:col-span-3">
                    <input className={`${input} mb-3`} placeholder="Search name or SKU" value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                    <div className="mb-4 flex gap-2">
                        {[['all', 'All'], ['product', 'Products'], ['service', 'Services']].map(([value, label]) => (
                            <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value}
                                className={chip(filter === value)}>
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                        {shown.map((item) => {
                            const out = item.type !== 'service' && Number(item.stock_quantity) <= 0;
                            return (
                                <button key={item.id} onClick={() => add(item)} disabled={out}
                                    className={`${panel} flex flex-col justify-between gap-3 p-4 text-left transition hover:border-[#5F8F3E] disabled:opacity-40 dark:hover:border-[#A8E800]`}>
                                    <span className="font-semibold">{item.name}</span>
                                    <span>
                                        <span className="block text-lg font-bold text-[#2D6A4F] dark:text-[#A8E800]">{peso(item.selling_price)}</span>
                                        <span className={`text-xs ${muted}`}>
                                            {item.type === 'service' ? 'Service' : out ? 'Out of stock' : `${item.stock_quantity} ${item.unit ?? ''} left`}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    {!shown.length && <p className={`${panel} p-10 text-center ${muted}`}>No items found.</p>}
                </div>

                <form onSubmit={checkout} className={`${panel} space-y-4 p-5 xl:col-span-2`}>
                    <div className="flex justify-between">
                        <h3 className="font-bold">Current sale</h3>
                        {cart.length > 0 && (
                            <button type="button" onClick={() => setCart([])} className={`text-sm hover:underline ${muted}`}>Clear</button>
                        )}
                    </div>

                    {cart.map((line, i) => (
                        <div key={line.inventory_item_id} className="border-b border-gray-100 pb-3 text-sm dark:border-[#1D3325]">
                            <div className="flex justify-between gap-3">
                                <span className="font-semibold">{line.description}</span>
                                <span>{peso(line.quantity * line.unit_price)}</span>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                                <button type="button" aria-label="Decrease quantity" className={step}
                                    onClick={() => setQuantity(i, Math.max(1, Number(line.quantity) - 1))}>−</button>
                                <input type="number" min="0.01" step="any" required aria-label="Quantity" className={`${input} !w-20 text-center`}
                                    value={line.quantity} onChange={(e) => setQuantity(i, e.target.value)} />
                                <button type="button" aria-label="Increase quantity" className={step}
                                    onClick={() => setQuantity(i, Number(line.quantity) + 1)}>+</button>
                                <button type="button" onClick={() => setCart(cart.filter((_, n) => n !== i))}
                                    className="ml-auto text-red-600 hover:underline dark:text-red-300">Remove</button>
                            </div>
                        </div>
                    ))}
                    {!cart.length && <p className={`py-6 text-center text-sm ${muted}`}>Click an item to add it.</p>}

                    <label className="block text-sm">Client
                        <select className={input} value={data.client_id} onChange={set('client_id')}>
                            <option value="">Walk-in</option>
                            {clients.map((c) => <option key={c.id} value={c.id}>{c.last_name}, {c.first_name}</option>)}
                        </select>
                    </label>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <label>Discount (₱)
                            <input type="number" min="0" step="any" className={input} value={data.discount} onChange={set('discount')} />
                        </label>
                        <label>Tax (₱)
                            <input type="number" min="0" step="any" className={input} value={data.tax} onChange={set('tax')} />
                        </label>
                    </div>

                    <div className="border-t border-gray-200 pt-3 dark:border-[#24402D]">
                        <p className={`flex justify-between text-sm ${muted}`}><span>Subtotal</span><span>{peso(subtotal)}</span></p>
                        <p className="flex justify-between text-2xl font-bold"><span>Total</span><span>{peso(total)}</span></p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {Object.entries(methods).map(([value, label]) => (
                            <button key={value} type="button" aria-pressed={data.payment_method === value}
                                onClick={() => setData({ ...data, payment_method: value })}
                                className={chip(data.payment_method === value)}>
                                {label}
                            </button>
                        ))}
                    </div>

                    {data.payment_method === 'cash' ? (
                        <label className="block text-sm">Amount tendered
                            <input type="number" min={Math.max(total, 0)} step="any" required className={input}
                                value={data.amount_tendered} onChange={set('amount_tendered')} />
                            {data.amount_tendered !== '' && change >= 0 && <span className="mt-1 block font-semibold">Change: {peso(change)}</span>}
                        </label>
                    ) : (
                        <label className="block text-sm">Reference number
                            <input className={input} value={data.reference_number} onChange={set('reference_number')} />
                        </label>
                    )}

                    {error && <p role="alert" className="text-sm text-red-600 dark:text-red-300">{error}</p>}
                    <button disabled={busy || !cart.length}
                        className="w-full rounded-full bg-[#2D6A4F] py-3 font-bold text-white hover:bg-[#245740] disabled:opacity-50">
                        {busy ? 'Processing...' : `Charge ${peso(total)}`}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}