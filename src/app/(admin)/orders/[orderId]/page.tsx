import dbConnect from "@/lib/dbConnect";
import Order, { OrderType } from "@/lib/models/Order";
import UpdateStatusForm from "@/components/admin/UpdateStatusForm";
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

// This function fetches a single order by its ID
async function getOrder(id: string): Promise<OrderType | null> {
  try {
    await dbConnect();
    const order = await Order.findById(id).lean<OrderType>();
    return order;
  } catch (error) {
    console.error("Failed to fetch order:", error);
    return null;
  }
}

export default async function OrderDetailPage({ params }: { params: { orderId: string } }) {
  const order = await getOrder(params.orderId);

  if (!order) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Order Not Found</h1>
        <p>The requested order could not be found.</p>
        <Link href="/orders" className="text-blue-500 hover:underline mt-4 inline-block">
          &larr; Back to all orders
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Order Details</h1>
          <p className="text-sm text-gray-500">Order ID: {order._id.toString()}</p>
        </div>
        <UpdateStatusForm order={plainify(order)} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Details Column */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Products in this Order</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Price per unit</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.products.map((item) => (
                    <TableRow key={item.productId.toString()}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.price.toLocaleString('fr-FR')} DZD</TableCell>
                      <TableCell className="text-right">{(item.price * item.quantity).toLocaleString('fr-FR')} DZD</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Customer Info Column */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Customer Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold">{order.customerName}</p>
                <a href={`mailto:${order.customerEmail}`} className="text-sm text-blue-500 hover:underline">{order.customerEmail}</a>
                <br />
                <a href={`tel:${order.customerPhone}`} className="text-sm text-blue-500 hover:underline">{order.customerPhone}</a>
              </div>
              <div>
                <p className="font-semibold">Shipping Address</p>
                <p className="text-sm text-gray-600">
                  {order.customerAddress}<br/>
                  {order.customerCity}
                </p>
              </div>
              <div className="border-t pt-4">
                <p className="font-semibold">Order Summary</p>
                <div className="flex justify-between text-sm">
                  <span>Status</span>
                  <Badge>{order.status}</Badge>
                </div>
                <div className="flex justify-between text-lg font-bold mt-2">
                  <span>Total Amount</span>
                  <span>{order.totalAmount.toLocaleString('fr-FR')} DZD</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}