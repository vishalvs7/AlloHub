import { Listing } from '@/types/listing';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface ListingTableProps {
  listings: Listing[];
}

export function ListingTable({ listings }: ListingTableProps) {
  if (listings.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">You haven't added any products yet.</p>
        <Link href="/my-listings/new">
          <Button variant="outline">Add Your First Product</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="border-b border-gray-200">
          <tr>
            <th className="pb-3 font-semibold text-gray-900">Product</th>
            <th className="pb-3 font-semibold text-gray-900">Price</th>
            <th className="pb-3 font-semibold text-gray-900">City</th>
            <th className="pb-3 font-semibold text-gray-900">Status</th>
            <th className="pb-3 font-semibold text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {listings.map((listing) => (
            <tr key={listing.id}>
              <td className="py-3">
                <div>
                  <div className="font-medium text-gray-900">{listing.title}</div>
                  <div className="text-sm text-gray-500 line-clamp-1">{listing.description}</div>
                </div>
              </td>
              <td className="py-3">₹{listing.price.toLocaleString()}</td>
              <td className="py-3">{listing.city}</td>
              <td className="py-3">
                <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                  listing.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {listing.status}
                </span>
              </td>
              <td className="py-3">
                <div className="flex gap-2">
                  <Link href={`/my-listings/${listing.id}`}>
                    <Button variant="outline" size="sm">View</Button>
                  </Link>
                  <Link href={`/my-listings/${listing.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}