import mongoose, { Document, Schema, Model, Types } from 'mongoose';

// --- THE FIX IS HERE ---
// Changed customerWilaya to customerCity to match the schema
export type OrderType = {
  _id: Types.ObjectId;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCity: string; // Corrected from customerWilaya
  customerAddress: string;
  products: {
    productId: Types.ObjectId;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// And here
export interface IOrder extends Document, Omit<OrderType, '_id'> {}

const OrderSchema: Schema<IOrder> = new Schema(
  {
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerCity: { type: String, required: true }, // This is already correct
    customerAddress: { type: String, required: true },
    products: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
  },
  { timestamps: true }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;