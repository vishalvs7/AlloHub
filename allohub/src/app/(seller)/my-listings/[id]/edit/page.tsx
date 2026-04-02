'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { db } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Listing } from '@/types/listing';
import { ListingForm } from '@/components/seller/ListingForm';

export default function EditListingPage() {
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
      <h1 className="text-3xl font-bold text-[#02074C] mb-2">Edit Product</h1>
      <p className="text-gray-600 mb-8">Update your product information</p>
      
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <ListingForm initialData={listing} isEditing={true} />
      </div>
    </div>
  );
}