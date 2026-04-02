'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/client';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    pendingEnquiries: 0,
    totalSellers: 0,
    pendingSellers: 0,
    totalListings: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch enquiries
        const enquiriesSnap = await getDocs(collection(db, COLLECTIONS.ENQUIRIES));
        const pendingEnquiriesSnap = await getDocs(
          query(collection(db, COLLECTIONS.ENQUIRIES), where('status', '==', 'pending'))
        );

        // Fetch sellers
        const sellersSnap = await getDocs(collection(db, COLLECTIONS.SELLERS));
        const pendingSellersSnap = await getDocs(
          query(collection(db, COLLECTIONS.SELLERS), where('status', '==', 'pending'))
        );

        // Fetch listings
        const listingsSnap = await getDocs(collection(db, COLLECTIONS.LISTINGS));

        setStats({
          totalEnquiries: enquiriesSnap.size,
          pendingEnquiries: pendingEnquiriesSnap.size,
          totalSellers: sellersSnap.size,
          pendingSellers: pendingSellersSnap.size,
          totalListings: listingsSnap.size,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-3xl font-bold text-[#02074C] mb-2">{stats.totalEnquiries}</div>
          <div className="text-gray-600">Total Enquiries</div>
          {stats.pendingEnquiries > 0 && (
            <div className="text-sm text-yellow-600 mt-2">
              {stats.pendingEnquiries} pending
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-3xl font-bold text-[#02074C] mb-2">{stats.totalSellers}</div>
          <div className="text-gray-600">Total Sellers</div>
          {stats.pendingSellers > 0 && (
            <div className="text-sm text-yellow-600 mt-2">
              {stats.pendingSellers} pending approval
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-3xl font-bold text-[#02074C] mb-2">{stats.totalListings}</div>
          <div className="text-gray-600">Total Products</div>
        </div>
      </div>
    </div>
  );
}