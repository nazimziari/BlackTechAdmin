import dbConnect from "@/lib/dbConnect";
import Order, { OrderType } from "@/lib/models/Order"; // Make sure to import OrderType
import Product from "@/lib/models/Product";
import Message from "@/lib/models/Message";
import { MessageSquare, ShoppingCart, Package } from 'lucide-react';

// Import the new table component
import RecentOrdersTable from '@/components/admin/RecentOrdersTable'; 

// This helper function is crucial for passing data to client components
const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

// A small component for our statistic cards
const StatCard = ({ title, value, icon }: { title: string, value: number, icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
    <div className="bg-black text-white p-3 rounded-md">
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

export default async function DashboardPage() {
  await dbConnect();
  
  // Fetch all necessary data in parallel for better performance
  const [orderCount, productCount, messageCount, recentOrders] = await Promise.all([
    Order.countDocuments({}),
    Product.countDocuments({}),
    Message.countDocuments({}),
    // Fetch the 5 most recent orders from the database
    Order.find({}).sort({ createdAt: -1 }).limit(5).lean<OrderType[]>()
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Orders" value={orderCount} icon={<ShoppingCart />} />
        <StatCard title="Total Products" value={productCount} icon={<Package />} />
        <StatCard title="Total Messages" value={messageCount} icon={<MessageSquare />} />
      </div>

      {/* Recent Orders Section */}
      <div className="mt-12">
        {/* We render our new component and pass the fetched orders as a prop */}
        {/* We use plainify to safely serialize the data */}
        <RecentOrdersTable orders={plainify(recentOrders)} />
      </div>
    </div>
  );
}