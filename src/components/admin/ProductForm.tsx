'use client';

import { useState, useEffect } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
// --- 1. IMPORT BOTH SERVER ACTIONS ---
import { addProduct, updateProduct } from '@/lib/actions'; 
import type { FormState } from '@/lib/actions';
import type { ProductType } from '@/lib/models/Product';
import ImageUpload from './ImageUpload';

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-black text-white font-semibold py-3 rounded-md hover:bg-gray-800 disabled:bg-gray-400"
    >
      {pending ? (isEditing ? 'Saving...' : 'Creating...') : (isEditing ? 'Save Changes' : 'Create Product')}
    </button>
  );
}

type ProductFormProps = {
  initialData?: ProductType | null;
};

export default function ProductForm({ initialData }: ProductFormProps) {
  const isEditing = !!initialData;
  const initialState: FormState = { success: false, message: '' };
  
  // --- 2. THE FIX IS HERE ---
  // We create a variable that holds the correct server action.
  // We use .bind() to pre-fill the 'productId' argument for the update action.
  const actionToUse = isEditing 
    ? updateProduct.bind(null, initialData._id.toString()) 
    : addProduct;
  
  // We then pass this variable to the useActionState hook.
  const [state, formAction] = useActionState(actionToUse, initialState);
  
  const [images, setImages] = useState<string[]>(initialData?.images || []);

  const handleFormAction = (formData: FormData) => {
    formData.append('images', JSON.stringify(images));
    formAction(formData);
  };

  return (
    <form action={handleFormAction} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
      {/* Name and Price */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
          <input type="text" id="name" name="name" defaultValue={initialData?.name} required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (DZD)</label>
          <input type="number" id="price" name="price" defaultValue={initialData?.price} required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
        <textarea id="description" name="description" defaultValue={initialData?.description} rows={4} className="mt-1 block w-full border border-gray-300 rounded-md p-2"></textarea>
      </div>

      {/* Category, Condition, Stock */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
          <select id="category" name="category" defaultValue={initialData?.category} required className="mt-1 block w-full border border-gray-300 rounded-md p-2">
            <option value="PCs">PCs</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
        <div>
          <label htmlFor="condition" className="block text-sm font-medium text-gray-700">Condition</label>
          <select id="condition" name="condition" defaultValue={initialData?.condition} required className="mt-1 block w-full border border-gray-300 rounded-md p-2">
            <option value="Neuf">Neuf</option>
            <option value="Comme neuf">Comme neuf</option>
            <option value="Execellent">Execellent</option>
            <option value="Bon">Bon</option>
            <option value="fonctionelle avec default">Fonctionelle avec default</option>
          </select>
        </div>
        <div>
          <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock Quantity</label>
          <input type="number" id="stock" name="stock" defaultValue={initialData?.stock} required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
        </div>
      </div>
      
      {/* Image Uploader */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Product Images</label>
        <ImageUpload
          value={images}
          onChange={(newUrl) => setImages((current) => [...current, newUrl])}
          onRemove={(urlToRemove) => setImages((current) => current.filter(image => image !== urlToRemove))}
        />
      </div>

      {/* Promotion Checkbox */}
      <div className="flex items-center gap-4">
        <input id="isOnPromotion" name="isOnPromotion" type="checkbox" defaultChecked={initialData?.isOnPromotion} className="h-4 w-4 rounded-sm" />
        <label htmlFor="isOnPromotion" className="text-sm font-medium text-gray-700">Is on promotion?</label>
      </div>
      
      {/* Submit Button & State Message */}
      <div>
        <SubmitButton isEditing={isEditing} />
      </div>
      {state?.message && (
        <p className={`text-sm ${state.success ? 'text-green-500' : 'text-red-500'}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}