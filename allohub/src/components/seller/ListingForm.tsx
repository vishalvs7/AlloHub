'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { db } from '@/lib/firebase/client';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';
import { Listing } from '@/types/listing';

interface ListingFormProps {
  initialData?: Listing;
  isEditing?: boolean;
}

export function ListingForm({ initialData, isEditing = false }: ListingFormProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    city: initialData?.city || '',
    category: initialData?.category || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!user) {
      setError('You must be logged in to add products');
      setLoading(false);
      return;
    }

    if (!formData.title || !formData.description || !formData.price || !formData.city || !formData.category) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      if (isEditing && initialData) {
        await updateDoc(doc(db, COLLECTIONS.LISTINGS, initialData.id), {
          ...formData,
          price: Number(formData.price),
          updatedAt: new Date(),
        });
      } else {
        await addDoc(collection(db, COLLECTIONS.LISTINGS), {
          ...formData,
          price: Number(formData.price),
          sellerId: user.uid,
          sellerName: user.displayName || 'Seller',
          status: 'active',
          images: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
      
      router.push('/my-listings');
      router.refresh();
    } catch (err) {
      console.error('Error saving listing:', err);
      setError('Failed to save product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      <Input
        label="Product Title"
        required
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        placeholder="e.g., Premium Steel Sheets"
      />

      <Textarea
        label="Description"
        required
        rows={5}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        placeholder="Describe your product in detail..."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Price (₹)"
          type="number"
          required
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          placeholder="5000"
        />

        <Input
          label="City"
          required
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          placeholder="Mumbai, Delhi, Bangalore, etc."
        />

        <Input
          label="Category"
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          placeholder="Steel, Cement, Tiles, etc."
        />
      </div>

      <div className="flex gap-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="bg-[#02074C] hover:bg-[#030860]"
        >
          {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Add Product')}
        </Button>
      </div>
    </form>
  );
}