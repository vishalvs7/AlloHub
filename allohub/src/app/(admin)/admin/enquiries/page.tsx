'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/client';
import { collection, getDocs, orderBy, query, updateDoc, doc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Enquiry } from '@/types/enquiry';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const q = query(collection(db, COLLECTIONS.ENQUIRIES), orderBy('createdAt', 'desc'));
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

  const updateStatus = async (enquiryId: string, status: 'pending' | 'approved' | 'dead') => {
    try {
      await updateDoc(doc(db, COLLECTIONS.ENQUIRIES, enquiryId), { status });
      await fetchEnquiries();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'approved': return 'success';
      case 'dead': return 'error';
      default: return 'warning';
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading enquiries...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-8">All Enquiries</h1>
      
      <div className="space-y-4">
        {enquiries.map((enquiry) => (
          <Card key={enquiry.id} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg">{enquiry.listingTitle}</h3>
                <p className="text-gray-600 text-sm mt-1">{enquiry.message}</p>
              </div>
              <Badge variant={getStatusVariant(enquiry.status)}>
                {enquiry.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="font-medium">Buyer:</span> {enquiry.buyerName}
              </div>
              <div>
                <span className="font-medium">Email:</span> {enquiry.buyerEmail}
              </div>
              <div>
                <span className="font-medium">Phone:</span> {enquiry.buyerPhone}
              </div>
              <div>
                <span className="font-medium">Date:</span> {new Date(enquiry.createdAt).toLocaleDateString()}
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => updateStatus(enquiry.id, 'approved')}
                disabled={enquiry.status === 'approved'}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateStatus(enquiry.id, 'dead')}
                disabled={enquiry.status === 'dead'}
              >
                Mark as Dead
              </Button>
            </div>
          </Card>
        ))}
        
        {enquiries.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No enquiries yet.
          </div>
        )}
      </div>
    </div>
  );
}