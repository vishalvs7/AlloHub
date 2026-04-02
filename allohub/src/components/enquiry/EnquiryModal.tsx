'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Listing } from '@/types/listing';
import { db } from '@/lib/firebase/client';
import { collection, addDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
}

export function EnquiryModal({ isOpen, onClose, listing }: EnquiryModalProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    message: `I'm interested in ${listing.title}`,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      // Redirect to login
      window.location.href = `/login?redirect=/store/${listing.id}`;
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, COLLECTIONS.ENQUIRIES), {
        listingId: listing.id,
        listingTitle: listing.title,
        buyerId: user.uid,
        buyerName: formData.name,
        buyerEmail: formData.email,
        buyerPhone: formData.phone,
        message: formData.message,
        status: 'pending',
        createdAt: new Date(),
      });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({
          name: user?.displayName || '',
          email: user?.email || '',
          phone: '',
          message: `I'm interested in ${listing.title}`,
        });
      }, 2000);
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      alert('Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="text-center py-8">
          <div className="text-green-600 text-5xl mb-4">✓</div>
          <h3 className="text-xl font-semibold mb-2">Enquiry Sent!</h3>
          <p className="text-gray-600">
            The seller will get back to you soon.
          </p>
          <Button onClick={onClose} className="mt-6">
            Close
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-2xl font-semibold text-[#02074C] mb-4">
          Enquire about {listing.title}
        </h2>
        
        <Input
          label="Name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        
        <Input
          label="Email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        
        <Input
          label="Phone"
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        
        <Textarea
          label="Message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
        
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-[#02074C] hover:bg-[#030860]"
        >
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </Button>
      </form>
    </Modal>
  );
}