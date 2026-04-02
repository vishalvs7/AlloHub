import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#02074C] mb-4">About AlloHub</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Connecting buyers with trusted sellers across India
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            At AlloHub, we're revolutionizing how businesses discover and connect with reliable suppliers. 
            Our platform eliminates middlemen, reduces procurement costs, and ensures transparency in every transaction.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
          <ul className="space-y-2 text-gray-600">
            <li>✓ Verified sellers across India</li>
            <li>✓ Real-time price comparisons</li>
            <li>✓ Secure enquiry management</li>
            <li>✓ Dedicated support team</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Ready to grow your business?</h2>
        <div className="flex gap-4 justify-center">
          <Link href="/store">
            <Button className="bg-[#02074C] hover:bg-[#030860]">
              Start Browsing
            </Button>
          </Link>
          <Link href="/sellers/register">
            <Button variant="outline">
              Become a Seller
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}