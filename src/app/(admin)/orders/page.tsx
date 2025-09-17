import dbConnect from "@/lib/dbConnect";
import Order, { OrderType } from "@/lib/models/Order";
import OrdersTable from "@/components/admin/OrdersTable";
import ExportButton from "@/components/admin/ExportButton"; // Import the new button

// This helper function is crucial for safely passing data from Server to Client Components
const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

// It's a best practice to isolate data-fetching logic into its own function
async function getOrders() {
  try {
    await dbConnect();
    // Fetch all orders, sorting by the most recent ones first
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean<OrderType[]>();
    return orders;
  } catch (error) {
    // Log the error for debugging on the server, but return an empty array to prevent the page from crashing
    console.error("Database Error: Failed to fetch orders.", error);
    return [];
  }
}

export default async function OrdersPage() {
  // Call our safe data-fetching function
  const orders = await getOrders();

  return (
    <div>
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        {/* The new, functional export button */}
        <ExportButton />
      </div>
      
      {/* Main Content Area */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* We conditionally render the table only if there are orders to display */}
        {orders && orders.length > 0 ? (
          <OrdersTable orders={plainify(orders)} />
        ) : (
          <p className="text-center text-gray-500">No orders found.</p>
        )}
      </div>
    </div>
  );
}