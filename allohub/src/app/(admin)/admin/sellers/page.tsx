'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/client';
import { collection, getDocs, updateDoc, doc, query, orderBy } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface SellerWithId {
  id: string;
  businessName: string;
  email: string;
  phone: string;
  city: string;
  status: string;
  userId: string;
  createdAt: Date;
}

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<SellerWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {
      const q = query(collection(db, COLLECTIONS.SELLERS), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const fetchedSellers: SellerWithId[] = [];
      querySnapshot.forEach((doc) => {
        fetchedSellers.push({ id: doc.id, ...doc.data() } as SellerWithId);
      });
      setSellers(fetchedSellers);
    } catch (error) {
      console.error('Error fetching sellers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSellerStatus = async (sellerId: string, userId: string, status: string) => {
    try {
      await updateDoc(doc(db, COLLECTIONS.SELLERS, sellerId), { status });
      
      if (status === 'approved') {
        await updateDoc(doc(db, COLLECTIONS.USERS, userId), { role: 'seller' });
      }
      
      await fetchSellers();
    } catch (error) {
      console.error('Error updating seller status:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading sellers...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-8">Seller Registrations</h1>
      
      <div className="space-y-4">
        {sellers.map((seller) => (
          <Card key={seller.id} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg">{seller.businessName}</h3>
                <p className="text-gray-600 text-sm">{seller.city}</p>
              </div>
              <Badge variant={seller.status === 'approved' ? 'success' : 'warning'}>
                {seller.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="font-medium">Email:</span> {seller.email}
              </div>
              <div>
                <span className="font-medium">Phone:</span> {seller.phone}
              </div>
              <div>
                <span className="font-medium">Registered:</span> {new Date(seller.createdAt).toLocaleDateString()}
              </div>
            </div>
            
            {seller.status === 'pending' && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => updateSellerStatus(seller.id, seller.userId, 'approved')}
                >
                  Approve Seller
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateSellerStatus(seller.id, seller.userId, 'rejected')}
                >
                  Reject
                </Button>
              </div>
            )}
          </Card>
        ))}
        
        {sellers.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No seller registrations yet.
          </div>
        )}
      </div>
    </div>
  );
}