import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function StoreNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center max-w-md mx-auto">
        <h1 className="text-4xl font-bold text-[#02074C] mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          Sorry, the product you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/store">
          <Button className="bg-[#02074C] hover:bg-[#030860]">
            Browse All Products
          </Button>
        </Link>
      </div>
    </div>
  );
}