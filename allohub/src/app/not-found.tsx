import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-[#02074C] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/">
            <Button className="bg-[#02074C] hover:bg-[#030860]">
              Go Home
            </Button>
          </Link>
          <Link href="/store">
            <Button variant="outline">
              Browse Store
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}