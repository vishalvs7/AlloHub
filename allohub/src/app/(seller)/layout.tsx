'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { db } from '@/lib/firebase/client';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';

export default function SellerLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isApproved, setIsApproved] = useState<boolean | null>(null);

  useEffect(() => {
    const checkSellerStatus = async () => {
      if (!user) {
        router.push('/login');
        return;
      }

      try {
        const q = query(
          collection(db, COLLECTIONS.SELLERS),
          where('userId', '==', user.uid)
        );
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
          const sellerData = querySnapshot.docs[0].data();
          if (sellerData.status === 'approved') {
            setIsApproved(true);
          } else {
            setIsApproved(false);
          }
        } else {
          setIsApproved(false);
        }
      } catch (error) {
        console.error('Error checking seller status:', error);
        setIsApproved(false);
      }
    };

    if (!loading) {
      checkSellerStatus();
    }
  }, [user, loading, router]);

  if (loading || isApproved === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02074C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (!isApproved) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
          <div className="text-yellow-600 text-5xl mb-4">⏳</div>
          <h1 className="text-2xl font-bold mb-2">Awaiting Approval</h1>
          <p className="text-gray-600 mb-6">
            Your seller account is pending review by our admin team.
            You'll receive an email once approved. This usually takes 24-48 hours.
          </p>
          <p className="text-sm text-gray-500">
            Need help? Contact us at support@allohub.com
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {children}
    </div>
  );
}