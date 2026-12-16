import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import { peso } from '../../Components/Report';

const card = 'rounded-xl bg-white p-4 shadow dark:bg-gray-800 dark:text-gray-200';
const input = 'w-full rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900';
const empty = { client_id: '', discount: '', tax: '', payment_method: 'cash', amount_tendered: '', reference_number: '' };

export default function Index({ items, clients }) {
    const [search, setSearch] = useState('');
    const [cart, setCart] = useState([]);
    const [data, setData] = useState(empty);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [done, setDone] = useState(null);

    const set = (key) => (e) => setData({ ...data, [key]: e.target.value });
    const subtotal = cart.reduce((sum, l) => sum + l.quantity * l.unit_price, 0);
    const total = subtotal - Number(data.discount) + Number(data.tax);
    const term = search.toLowerCase();
    const shown = items.filter((i) => `${i.name} ${i.sku ?? ''}`.toLowerCase().includes(term));

    const add = (item) => {
        setDone(null);
        setCart((current) => current.some((l) => l.inventory_item_id === item.id)
            ? current.map((l) => (l.inventory_item_id === item.id ? { ...l, quantity: Number(l.quantity) + 1 } : l))
            : [...current, { inventory_item_id: item.id, description: item.name, quantity: 1, unit_price: Number(item.selling_price) }]);
    };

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
            {done && (
                <div className="mb-4 rounded bg-green-100 p-3 text-green-800">
                    {done.invoice_number} saved. Change: <b>{peso(done.change)}</b>{' '}
                    <Link href={route('pos.receipt', done.invoice.id)} className="underline">View receipt</Link>
                </div>
            )}

            <div className="grid gap-4 xl:grid-cols-5">
                <div className="xl:col-span-3">
                    <input className={`${input} mb-3`} placeholder="Search name or SKU..." value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                        {shown.map((item) => {
                            const out = item.type !== 'service' && Number(item.stock_quantity) <= 0;
                            return (
                                <button key={item.id} onClick={() => add(item)} disabled={out}
                                    className={`${card} text-left disabled:opacity-40`}>
                                    <p className="font-bold">{item.name}</p>
                                    <p className="text-sm">{peso(item.selling_price)}</p>
                                    <p className="text-xs text-gray-500">
                                        {item.type === 'service' ? 'Service' : `${item.stock_quantity} ${item.unit ?? ''} left`}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <form onSubmit={checkout} className={`${card} space-y-3 self-start xl:col-span-2`}>
                    <h3 className="font-bold">Cart</h3>
                    {cart.map((line, i) => (
                        <div key={line.inventory_item_id} className="flex items-center gap-2 text-sm">
                            <span className="flex-1">{line.description}</span>
                            <input type="number" min="0.01" step="any" required className={`${input} !w-20`} value={line.quantity}
                                onChange={(e) => setCart(cart.map((l, n) => (n === i ? { ...l, quantity: e.target.value } : l)))} />
                            <span className="w-24 text-right">{peso(line.quantity * line.unit_price)}</span>
                            <button type="button" className="text-red-600" onClick={() => setCart(cart.filter((_, n) => n !== i))}>✕</button>
                        </div>
                    ))}
                    {!cart.length && <p className="text-sm text-gray-500">Click an item to add it.</p>}

                    <select className={input} value={data.client_id} onChange={set('client_id')}>
                        <option value="">Walk-in</option>
                        {clients.map((c) => <option key={c.id} value={c.id}>{c.last_name}, {c.first_name}</option>)}
                    </select>
                    <div className="flex gap-2">
                        <input type="number" min="0" step="any" className={input} placeholder="Discount" value={data.discount} onChange={set('discount')} />
                        <input type="number" min="0" step="any" className={input} placeholder="Tax" value={data.tax} onChange={set('tax')} />
                    </div>
                    <p className="text-right text-xl font-black">Total: {peso(total)}</p>
                    <select className={input} value={data.payment_method} onChange={set('payment_method')}>
                        {['cash', 'card', 'gcash', 'maya', 'online'].map((m) => <option key={m} value={m}>{m.toUpperCase()}</option>)}
                    </select>
                    {data.payment_method === 'cash' ? (
                        <input type="number" min={Math.max(total, 0)} step="any" required className={input} placeholder="Amount tendered"
                            value={data.amount_tendered} onChange={set('amount_tendered')} />
                    ) : (
                        <input className={input} placeholder="Reference number" value={data.reference_number} onChange={set('reference_number')} />
                    )}
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <button disabled={busy || !cart.length} className="w-full rounded-md bg-[#1B4332] py-2 font-bold text-[#A8E800] disabled:opacity-50">
                        {busy ? 'Processing...' : 'Checkout'}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}