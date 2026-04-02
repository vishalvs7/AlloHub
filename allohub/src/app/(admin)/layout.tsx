'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { db } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        router.push('/login');
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, user.uid));
        const userData = userDoc.data();
        
        if (userData?.role === 'admin') {
          setIsAdmin(true);
        } else {
          router.push('/');
        }
      } catch (error) {
        console.error('Error checking admin status:', error);
        router.push('/');
      }
    };

    if (!loading) {
      checkAdmin();
    }
  }, [user, loading, router]);

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02074C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-[#02074C] text-white min-h-screen">
          <div className="p-6">
            <h2 className="text-xl font-bold">Admin Panel</h2>
          </div>
          <nav className="mt-6">
            <Link href="/admin" className="block px-6 py-3 hover:bg-[#030860] transition">
              Dashboard
            </Link>
            <Link href="/admin/enquiries" className="block px-6 py-3 hover:bg-[#030860] transition">
              Enquiries
            </Link>
            <Link href="/admin/sellers" className="block px-6 py-3 hover:bg-[#030860] transition">
              Sellers
            </Link>
            <Link href="/admin/listings" className="block px-6 py-3 hover:bg-[#030860] transition">
              Listings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}