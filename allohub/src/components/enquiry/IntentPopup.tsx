'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { db } from '@/lib/firebase/client';
import { collection, addDoc } from 'firebase/firestore';
import { COLLECTIONS } from '@/lib/firebase/collections';

interface IntentPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IntentPopup({ isOpen, onClose }: IntentPopupProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    lookingFor: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await addDoc(collection(db, COLLECTIONS.LEADS), {
        ...formData,
        createdAt: new Date(),
        source: 'intent-popup',
      });
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', lookingFor: '' });
      }, 2000);
    } catch (error) {
      console.error('Error saving lead:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="text-center py-8">
          <div className="text-green-600 text-5xl mb-4">✓</div>
          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
          <p className="text-gray-600">
            We'll connect you with the best sellers.
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-2xl font-semibold text-[#02074C] mb-2">
          Are you looking for something?
        </h2>
        <p className="text-gray-600 mb-4">
          Tell us what you need and we'll help you find the best deals.
        </p>
        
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
        
        <Input
          label="What are you looking for?"
          placeholder="e.g., Steel sheets, Cement, Tiles..."
          required
          value={formData.lookingFor}
          onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
        />
        
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Maybe Later
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="flex-1 bg-[#02074C] hover:bg-[#030860]"
          >
            {loading ? 'Submitting...' : 'Get Help'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}