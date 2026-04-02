'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase/client';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Enquiry } from '@/types/enquiry';
import { EnquiryCard } from '@/components/enquiry/EnquiryCard';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function MyEnquiriesPage() {
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnquiries = async () => {
      if (!user) return;
      
      try {
        const q = query(
          collection(db, COLLECTIONS.ENQUIRIES),
          where('buyerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const fetchedEnquiries: Enquiry[] = [];
        querySnapshot.forEach((doc) => {
          fetchedEnquiries.push({ id: doc.id, ...doc.data() } as Enquiry);
        });
        setEnquiries(fetchedEnquiries);
      } catch (error) {
        console.error('Error fetching enquiries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, [user]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading your enquiries...</p>
      </div>
    );
  }

  if (enquiries.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-[#02074C] mb-4">My Enquiries</h1>
        <p className="text-gray-600 mb-6">You haven't made any enquiries yet.</p>
        <Link href="/store">
          <Button className="bg-[#02074C] hover:bg-[#030860]">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-2">My Enquiries</h1>
      <p className="text-gray-600 mb-8">
        Track the status of all your product enquiries
      </p>
      
      <div className="space-y-4">
        {enquiries.map((enquiry) => (
          <EnquiryCard key={enquiry.id} enquiry={enquiry} />
        ))}
      </div>
    </div>
  );
}