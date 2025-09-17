import Link from 'next/link';
import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'BlackTech Admin',
  description: 'Admin dashboard for BlackTech',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // --- THE FIX IS HERE ---
    // Add suppressHydrationWarning to the html and body tags
    <html lang="en" suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <div className="flex h-screen bg-gray-100">
          {/* Sidebar */}
          <aside className="w-64 bg-black text-white flex flex-col p-4">
            <h1 className="text-2xl font-bold mb-8">BlackTech Admin</h1>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="p-2 rounded-md hover:bg-gray-800">Dashboard</Link>
              <Link href="/products" className="p-2 rounded-md hover:bg-gray-800">Products</Link>
              <Link href="/orders" className="p-2 rounded-md hover:bg-gray-800">Orders</Link>
              <Link href="/messages" className="p-2 rounded-md hover:bg-gray-800">Messages</Link>
            </nav>
            <div className="mt-auto">
              {/* This will be a real sign-out button later */}
              <button className="w-full p-2 text-left rounded-md hover:bg-gray-800">Sign Out</button>
            </div>
          </aside>
          
          {/* Main Content Area */}
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}