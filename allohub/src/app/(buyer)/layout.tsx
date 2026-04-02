'use client';

import { ReactNode } from 'react';
import { AuthGuard } from '@/components/auth/AuthGuard';

export default function BuyerLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard requireAuth={true}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </div>
    </AuthGuard>
  );
}