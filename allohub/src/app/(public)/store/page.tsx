'use client';

import { useEffect, useState } from 'react';
import { ProductGrid } from '@/components/store/ProductGrid';
import { Listing } from '@/types/listing';
import { db } from '@/lib/firebase/client';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';

export default function StorePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const q = query(
          collection(db, COLLECTIONS.LISTINGS),
          where('status', '==', 'active')
        );
        const querySnapshot = await getDocs(q);
        const fetchedListings: Listing[] = [];
        querySnapshot.forEach((doc) => {
          fetchedListings.push({ id: doc.id, ...doc.data() } as Listing);
        });
        setListings(fetchedListings);
      } catch (error) {
        console.error('Error fetching listings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-500">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#02074C] mb-2">All Products</h1>
      <p className="text-gray-600 mb-8">
        Browse products from verified sellers across India
      </p>
      <ProductGrid listings={listings} />
    </div>
  );
}