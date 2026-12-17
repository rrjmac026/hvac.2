import { Link } from '@inertiajs/react';
import Details, { card, link } from '../../../Components/Details';

export default function Show({ supplier }) {
    return (
        <Details
            title={supplier.name}
            back={route('admin.suppliers.index')}
            edit={route('admin.suppliers.edit', supplier.id)}
            rows={[
                ['Contact person', supplier.contact_person],
                ['Email', supplier.email],
                ['Phone', supplier.phone],
                ['Address', supplier.address],
                ['Notes', supplier.notes],
                ['Status', supplier.is_active ? 'Active' : 'Inactive'],
            ]}
        >
            <div className={card}>
                <h3 className="mb-2 font-bold">Items supplied</h3>
                {supplier.inventory_items.map((item) => (
                    <p key={item.id} className="py-1">
                        <Link href={route('admin.inventory.show', item.id)} className={link}>{item.name}</Link>
                        {' · '}Stock: {Number(item.stock_quantity)} {item.unit}
                    </p>
                ))}
                {!supplier.inventory_items.length && <p>No items yet.</p>}
            </div>

            <div className={card}>
                <h3 className="mb-2 font-bold">Recent purchase orders</h3>
                {supplier.purchase_orders.map((po) => (
                    <p key={po.id} className="py-1">
                        <Link href={route('admin.purchase-orders.show', po.id)} className={link}>{po.order_number}</Link>
                        {' · '}{po.ordered_at} · {po.status} · ₱{Number(po.total_cost).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </p>
                ))}
                {!supplier.purchase_orders.length && <p>No purchase orders yet.</p>}
            </div>
        </Details>
    );
}