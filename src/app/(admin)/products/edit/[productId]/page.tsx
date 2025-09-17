import dbConnect from "@/lib/dbConnect";
import Product, { ProductType } from "@/lib/models/Product";
import ProductForm from "@/components/admin/ProductForm";

const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

// This async function fetches the specific product by its ID
async function getProduct(id: string): Promise<ProductType | null> {
  await dbConnect();
  const product = await Product.findById(id).lean<ProductType>();
  if (!product) return null;
  return product;
}

export default async function EditProductPage({ params }: { params: { productId: string } }) {
  const product = await getProduct(params.productId);

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Edit Product</h1>
      {/* We will pass the fetched product data to our form */}
      <ProductForm initialData={plainify(product)} />
    </div>
  );
}