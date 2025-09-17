'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import dbConnect from './dbConnect';
import Product from './models/Product';
import Message from './models/Message';
import Order, { OrderType } from './models/Order';
import * as XLSX from 'xlsx'; // Import the xlsx library

// This is the shared type for our form state responses.
export type FormState = {
  success: boolean;
  message: string;
};

// --- HELPER FUNCTION ---
function validateFormData(formData: FormData) {
  const name = formData.get('name') as string;
  const price = Number(formData.get('price'));
  if (!name || name.length < 3) return "Name must be at least 3 characters.";
  if (isNaN(price) || price <= 0) return "Price must be a positive number.";
  return null;
}

// --- PRODUCT ACTIONS ---

export async function addProduct(previousState: FormState, formData: FormData): Promise<FormState> {
  const validationError = validateFormData(formData);
  if (validationError) return { success: false, message: validationError };
  try {
    await dbConnect();
    const imageString = formData.get('images') as string;
    if (!imageString) return { success: false, message: "No images were uploaded." };
    const images = JSON.parse(imageString);
    if (!Array.isArray(images) || images.length === 0) return { success: false, message: "You must upload at least one image." };
    const newProduct = {
      name: formData.get('name'), description: formData.get('description'), price: Number(formData.get('price')),
      category: formData.get('category'), type: formData.get('type') || undefined, condition: formData.get('condition'),
      images: images, stock: Number(formData.get('stock')), isOnPromotion: formData.get('isOnPromotion') === 'on',
    };
    await Product.create(newProduct);
  } catch (error) { return { success: false, message: "Database error: Failed to create product." }; }
  revalidatePath('/products');
  redirect('/products');
}

export async function updateProduct(productId: string, previousState: FormState, formData: FormData): Promise<FormState> {
  if (!productId) return { success: false, message: "Product ID is missing." };
  const validationError = validateFormData(formData);
  if (validationError) return { success: false, message: validationError };
  try {
    await dbConnect();
    const imageString = formData.get('images') as string;
    const images = JSON.parse(imageString);
    if (!images || images.length === 0) return { success: false, message: "At least one image is required." };
    const updatedData = {
      name: formData.get('name'), description: formData.get('description'), price: Number(formData.get('price')),
      category: formData.get('category'), type: formData.get('type') || undefined, condition: formData.get('condition'),
      images: images, stock: Number(formData.get('stock')), isOnPromotion: formData.get('isOnPromotion') === 'on',
    };
    await Product.findByIdAndUpdate(productId, updatedData);
  } catch (error) { return { success: false, message: "Database error: Failed to update product." }; }
  revalidatePath('/products');
  revalidatePath(`/products/edit/${productId}`);
  redirect('/products');
}

export async function deleteProduct(productId: string): Promise<FormState> {
  if (!productId) return { success: false, message: "Product ID is missing." };
  try {
    await dbConnect();
    await Product.findByIdAndDelete(productId);
    revalidatePath('/products');
    return { success: true, message: "Product deleted successfully." };
  } catch (error) { return { success: false, message: "Database error: Failed to delete product." }; }
}

// --- MESSAGE ACTIONS ---

export async function markMessageAsRead(messageId: string): Promise<FormState> {
  if (!messageId) return { success: false, message: "Message ID is missing." };
  try {
    await dbConnect();
    await Message.findByIdAndUpdate(messageId, { isRead: true });
    revalidatePath('/messages');
    return { success: true, message: "Message marked as read." };
  } catch (error) { return { success: false, message: "Database error." }; }
}

// --- ORDER ACTIONS ---

export async function updateOrderStatus(orderId: string, newStatus: OrderType['status']): Promise<FormState> {
  if (!orderId || !newStatus) return { success: false, message: "Missing required fields." };
  try {
    await dbConnect();
    await Order.findByIdAndUpdate(orderId, { status: newStatus });
    revalidatePath(`/orders/${orderId}`);
    revalidatePath('/orders');
    return { success: true, message: "Order status updated." };
  } catch (error) { return { success: false, message: "Database error." }; }
}

export async function exportOrdersToExcel() {
  try {
    await dbConnect();
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean<OrderType[]>();
    if (orders.length === 0) return { success: false, message: "No orders to export." };
    const formattedOrders = orders.map(order => ({
      'Order ID': order._id.toString(), 'Customer Name': order.customerName, 'Customer Email': order.customerEmail,
      'Customer Phone': order.customerPhone, 'City': order.customerCity, 'Address': order.customerAddress,
      'Status': order.status, 'Total Amount (DZD)': order.totalAmount, 'Date': new Date(order.createdAt).toLocaleDateString('fr-FR'),
      'Products': order.products.map(p => `${p.quantity} x ${p.name}`).join(', '),
    }));
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(formattedOrders);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");
    const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });
    return { success: true, buffer: Buffer.from(buffer).toString('base64') };
  } catch (error) {
    console.error("Error exporting orders:", error);
    return { success: false, message: "Failed to export orders." };
  }
}