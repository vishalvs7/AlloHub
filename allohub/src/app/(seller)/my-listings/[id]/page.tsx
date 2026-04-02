'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { db } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Listing } from '@/types/listing';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const docRef = doc(db, COLLECTIONS.LISTINGS, params.id as string);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setListing({ id: docSnap.id, ...docSnap.data() } as Listing);
        } else {
          router.push('/my-listings');
        }
      } catch (error) {
        console.error('Error fetching listing:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading product details...</p>
      </div>
    );
  }

  if (!listing) {
    return null;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#02074C]">{listing.title}</h1>
        <div className="flex gap-3">
          <Link href={`/my-listings/${listing.id}/edit`}>
            <Button variant="outline">Edit</Button>
          </Link>
          <Button variant="outline" onClick={() => router.back()}>
            Back
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-gray-700 mb-1">Description</h3>
            <p className="text-gray-600">{listing.description}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-700 mb-1">Price</h3>
              <p className="text-2xl font-bold text-[#02074C]">
                ₹{listing.price.toLocaleString()}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-1">City</h3>
              <p className="text-gray-600">{listing.city}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-1">Category</h3>
              <p className="text-gray-600">{listing.category}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-1">Status</h3>
              <p className="text-gray-600">
                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                  listing.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {listing.status}
                </span>
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}