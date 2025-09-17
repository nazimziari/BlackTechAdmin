'use client';

import { ProductType } from '@/lib/models/Product';
import Link from 'next/link';
import { FilePenLine, Trash2, ImageIcon } from 'lucide-react';
// --- 1. IMPORT THE SERVER ACTION ---
import { deleteProduct } from '@/lib/actions';
// --- 2. IMPORT THE useTransition HOOK ---
import { useTransition } from 'react';

export default function ProductsTable({ products }: { products: ProductType[] }) {
  // 3. Initialize the transition hook. 'isPending' will be true while the action is running.
  let [isPending, startTransition] = useTransition();
  
  const handleDelete = (id: string, name:string) => {
    if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      // 4. Wrap the server action call in startTransition.
      //    This tells React to keep the current UI responsive while the server is working.
      startTransition(async () => {
        const result = await deleteProduct(id);
        if (!result.success) {
          // You can replace this with a more elegant toast notification later
          alert(`Error: ${result.message}`);
        }
        // If successful, the revalidatePath in the action will automatically refresh the product list.
      });
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className={`overflow-x-auto ${isPending ? 'opacity-50' : ''}`}>
        <table className="w-full text-left">
          {/* ... thead is unchanged ... */}
          <tbody>
            {products.map((product) => {
              const imageCount = Array.isArray(product.images) ? product.images.length : 0;

              return (
                <tr key={product._id.toString()} className="border-b hover:bg-gray-50">
                  <td className="p-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ImageIcon size={16} />
                      <span>{imageCount}</span>
                    </div>
                  </td>
                  <td className="p-2 font-medium">{product.name}</td>
                  <td className="p-2 text-sm text-gray-600">{product.category}</td>
                  <td className="p-2 text-sm text-gray-600">{product.price.toLocaleString('fr-FR')} DZD</td>
                  <td className="p-2 text-sm text-gray-600">{product.stock}</td>
                  <td className="p-2">
                    <div className="flex items-center gap-4">
                      <Link href={`/products/edit/${product._id.toString()}`} className="text-gray-500 hover:text-blue-600">
                        <FilePenLine size={18} />
                      </Link>
                      {/* --- 5. THE onClick HANDLER IS NOW FULLY FUNCTIONAL --- */}
                      <button 
                        onClick={() => handleDelete(product._id.toString(), product.name)} 
                        className="text-gray-500 hover:text-red-600"
                        disabled={isPending} // Disable the button while an operation is pending
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}