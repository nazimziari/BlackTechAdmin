import mongoose, { Document, Schema, Model, Types } from 'mongoose';

export type MessageType = {
  _id: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  message: string;
  isRead: boolean; // --- 1. ADD isRead STATUS ---
  createdAt: Date;
  updatedAt: Date;
}

export interface IMessage extends Document, Omit<MessageType, '_id'> {}

const MessageSchema: Schema<IMessage> = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true, maxLength: 100 },
    // --- 2. ADD isRead TO THE SCHEMA ---
    // New messages will automatically be marked as unread.
    isRead: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);

export default Message;