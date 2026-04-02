'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { db } from '@/lib/firebase/client';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import Link from 'next/link';

export default function SellerRegistrationPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    gstNumber: '',
    city: '',
    phone: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      router.push('/login?redirect=/sellers/register');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Check if user already registered as seller
      const sellerData = {
        userId: user.uid,
        ...formData,
        email: formData.email || user.email,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await addDoc(collection(db, COLLECTIONS.SELLERS), sellerData);
      
      // Update user role
      const userRef = doc(db, COLLECTIONS.USERS, user.uid);
      await updateDoc(userRef, {
        role: 'seller_pending',
      });

      setSuccess(true);
      setTimeout(() => {
        router.push('/seller-dashboard');
      }, 2000);
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
          <div className="text-green-600 text-5xl mb-4">✓</div>
          <h1 className="text-2xl font-bold mb-2">Registration Submitted!</h1>
          <p className="text-gray-600 mb-6">
            Your seller account is pending approval. We'll notify you once approved.
          </p>
          <Button onClick={() => router.push('/')}>
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-[#02074C] mb-2">Register as Seller</h1>
        <p className="text-gray-600 mb-6">
          Join AlloHub to reach more customers and grow your business
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Business Name"
            required
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            placeholder="Your Business Name"
          />

          <Input
            label="GST Number (Optional)"
            value={formData.gstNumber}
            onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
            placeholder="22AAAAA0000A1Z"
          />

          <Input
            label="City"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Mumbai, Delhi, Bangalore, etc."
          />

          <Input
            label="Phone Number"
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="9876543210"
          />

          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder={user?.email || 'business@example.com'}
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#02074C] hover:bg-[#030860]"
          >
            {loading ? 'Submitting...' : 'Register as Seller'}
          </Button>

          <p className="text-center text-sm text-gray-600">
            Already have a seller account?{' '}
            <Link href="/seller-dashboard" className="text-[#02074C] hover:underline">
              Go to Dashboard
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}