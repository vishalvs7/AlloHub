'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Listing } from '@/types/listing';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EnquiryModal } from '@/components/enquiry/EnquiryModal';

interface ProductCardProps {
  listing: Listing;
}

export function ProductCard({ listing }: ProductCardProps) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <Link href={`/store/${listing.id}`}>
          <div className="relative h-48 w-full bg-gray-100">
            {listing.images?.[0] ? (
              <Image
                src={listing.images[0]}
                alt={listing.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                No image
              </div>
            )}
          </div>
        </Link>
        <div className="p-4">
          <Link href={`/store/${listing.id}`}>
            <h3 className="font-semibold text-lg mb-1 line-clamp-1 hover:text-[#02074C]">
              {listing.title}
            </h3>
          </Link>
          <p className="text-gray-600 text-sm mb-2 line-clamp-2">
            {listing.description}
          </p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[#02074C] font-bold text-xl">
              ₹{listing.price.toLocaleString()}
            </span>
            <span className="text-gray-500 text-sm">{listing.city}</span>
          </div>
          <Button
            onClick={() => setIsEnquiryOpen(true)}
            className="w-full bg-[#02074C] hover:bg-[#030860]"
          >
            Enquire Now
          </Button>
        </div>
      </Card>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        listing={listing}
      />
    </>
  );
}