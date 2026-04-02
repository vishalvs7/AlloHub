'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase/client';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Listing } from '@/types/listing';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ListingTable } from '@/components/seller/ListingTable';

export default function MyListingsPage() {
  const { user } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      if (!user) return;
      
      try {
        const q = query(
          collection(db, COLLECTIONS.LISTINGS),
          where('sellerId', '==', user.uid)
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
  }, [user]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#02074C] mb-2">My Products</h1>
          <p className="text-gray-600">Manage your product listings</p>
        </div>
        <Link href="/my-listings/new">
          <Button className="bg-[#02074C] hover:bg-[#030860]">
            + Add New Product
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : (
          <ListingTable listings={listings} />
        )}
      </div>
    </div>
  );
}