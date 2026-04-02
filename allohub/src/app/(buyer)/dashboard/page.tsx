'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function BuyerDashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-2">
        Welcome back, {user?.displayName || 'Buyer'}!
      </h1>
      <p className="text-gray-600 mb-8">
        Manage your enquiries and track requests
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* My Enquiries Card */}
        <Link href="/my-enquiries">
          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-3xl mb-3">📋</div>
            <h3 className="text-xl font-semibold mb-2">My Enquiries</h3>
            <p className="text-gray-600 mb-4">
              View all your product enquiries and their status
            </p>
            <Button variant="outline" size="sm">
              View Enquiries →
            </Button>
          </div>
        </Link>

        {/* Browse Products Card */}
        <Link href="/store">
          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <div className="text-3xl mb-3">🛍️</div>
            <h3 className="text-xl font-semibold mb-2">Browse Products</h3>
            <p className="text-gray-600 mb-4">
              Discover new products from verified sellers
            </p>
            <Button variant="outline" size="sm">
              Browse Store →
            </Button>
          </div>
        </Link>
      </div>
    </div>
  );
}