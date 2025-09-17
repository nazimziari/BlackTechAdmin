import { OrderType } from '@/lib/models/Order';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

// A small component to make the status look like a colored badge
const StatusBadge = ({ status }: { status: string }) => {
  const baseClasses = "px-2 py-1 text-xs font-medium rounded-full";
  const statusClasses = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Confirmed': 'bg-blue-100 text-blue-800',
    'Shipped': 'bg-indigo-100 text-indigo-800',
    'Delivered': 'bg-green-100 text-green-800',
    'Cancelled': 'bg-red-100 text-red-800',
  };
  return <span className={`${baseClasses} ${statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800'}`}>{status}</span>
}

export default function RecentOrdersTable({ orders }: { orders: OrderType[] }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="py-2">Customer</th>
              <th className="py-2">Total</th>
              <th className="py-2">Status</th>
              <th className="py-2">Date</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id.toString()} className="border-b hover:bg-gray-50">
                <td className="py-3">{order.customerName}</td>
                <td className="py-3">{order.totalAmount.toLocaleString('fr-FR')} DZD</td>
                <td className="py-3"><StatusBadge status={order.status} /></td>
                <td className="py-3 text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="py-3">
                  <Link href={`/orders/${order._id.toString()}`} className="text-gray-500 hover:text-black">
                    <ArrowUpRight size={18} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}