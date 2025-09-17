import { OrderType } from '@/lib/models/Order';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';

const statusVariants = {
  'Pending': 'default',
  'Confirmed': 'secondary',
  'Shipped': 'outline',
  'Delivered': 'destructive', // You can customize these colors
  'Cancelled': 'destructive',
}

export default function OrdersTable({ orders }: { orders: OrderType[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order._id.toString()}>
            <TableCell>
              <Link href={`/orders/${order._id.toString()}`} className="font-medium hover:underline">
                {order.customerName}
              </Link>
            </TableCell>
            <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
            <TableCell>
              <Badge variant={statusVariants[order.status as keyof typeof statusVariants] || 'default'}>
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{order.totalAmount.toLocaleString('fr-FR')} DZD</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}