'use client';

import { useIntentPopup } from '@/hooks/useIntentPopup';
import { IntentPopup } from '@/components/enquiry/IntentPopup';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function HomePage() {
  const { showPopup, closePopup } = useIntentPopup();

  return (
    <>
      <IntentPopup isOpen={showPopup} onClose={closePopup} />
      
      {/* Hero Section */}
      <section className="bg-[#02074C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Connect with Trusted Sellers
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Find the best products from verified sellers across India. Get quotes, compare prices, and save time.
            </p>
            <Link href="/store">
              <Button size="lg" className="bg-white text-[#02074C] hover:bg-gray-100">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="text-gray-600 mt-2">Simple steps to get what you need</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#02074C]">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Browse Products</h3>
              <p className="text-gray-600">Explore products from verified sellers across India</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#02074C]">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Send Enquiry</h3>
              <p className="text-gray-600">Tell us what you need and get the best quotes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#02074C]">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Connected</h3>
              <p className="text-gray-600">We'll connect you with the right sellers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to find the best deals?
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of buyers who trust AlloHub
          </p>
          <Link href="/store">
            <Button size="lg" className="bg-[#02074C] hover:bg-[#030860]">
              Start Browsing
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}