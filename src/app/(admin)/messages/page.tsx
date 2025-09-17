import dbConnect from "@/lib/dbConnect";
import Message, { MessageType } from "@/lib/models/Message";
import MessagesList from "@/components/admin/MessagesList";

const plainify = (obj: any) => JSON.parse(JSON.stringify(obj));

export default async function MessagesPage() {
  await dbConnect();
  
  // Fetch all messages, sorted by most recent first
  const messages = await Message.find({}).sort({ createdAt: -1 }).lean<MessageType[]>();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Messages</h1>
      <MessagesList messages={plainify(messages)} />
    </div>
  );
}