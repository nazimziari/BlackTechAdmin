import dbConnect from "@/lib/dbConnect";
import Product, { ProductType } from "@/lib/models/Product";
import ProductsTable from "@/components/admin/ProductsTable";
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

export default async function ProductsPage() {
  await dbConnect();
  
  // Fetch all products, sorted by most recently created
  const products = await Product.find({}).sort({ createdAt: -1 }).lean<ProductType[]>();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link 
          href="/products/new" 
          className="bg-black text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-gray-800"
        >
          <PlusCircle size={20} />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* We pass the serialized product data to our Client Component */}
      <ProductsTable products={plainify(products)} />
    </div>
  );
}