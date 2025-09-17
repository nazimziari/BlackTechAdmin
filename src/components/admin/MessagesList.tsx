'use client';

import { useState, useTransition } from 'react';
import { MessageType } from '@/lib/models/Message';
import { markMessageAsRead } from '@/lib/actions';

export default function MessagesList({ messages }: { messages: MessageType[] }) {
  const [selectedMessage, setSelectedMessage] = useState<MessageType | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleMessageClick = (message: MessageType) => {
    setSelectedMessage(message);
    // If the message is unread, call the server action to mark it as read
    if (!message.isRead) {
      startTransition(() => {
        markMessageAsRead(message._id.toString());
      });
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Inbox</h3>
      <ul className="divide-y divide-gray-200">
        {messages.map((message) => (
          <li key={message._id.toString()}>
            <button 
              onClick={() => handleMessageClick(message)} 
              className="w-full text-left p-4 hover:bg-gray-50 flex items-center gap-4"
            >
              {/* Unread Indicator Dot */}
              {!message.isRead && (
                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full flex-shrink-0"></div>
              )}
              <div className={`flex-1 ${!message.isRead ? 'font-bold' : 'font-normal'}`}>
                <div className="flex justify-between items-baseline">
                  <p className="text-gray-900">{message.name}</p>
                  <p className="text-xs text-gray-500">{new Date(message.createdAt).toLocaleDateString()}</p>
                </div>
                <p className="text-sm text-gray-600 truncate">{message.message}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      {/* A simple way to display the selected message content */}
      {selectedMessage && (
        <div className="mt-6 border-t pt-6">
          <h4 className="font-bold">{selectedMessage.name}</h4>
          <p className="text-sm text-gray-500">{selectedMessage.email} | {selectedMessage.phone}</p>
          <p className="mt-4 whitespace-pre-wrap">{selectedMessage.message}</p>
        </div>
      )}
    </div>
  );
}