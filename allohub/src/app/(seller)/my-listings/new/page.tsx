import { ListingForm } from '@/components/seller/ListingForm';

export default function NewListingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[#02074C] mb-2">Add New Product</h1>
      <p className="text-gray-600 mb-8">List your product to reach more customers</p>
      
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <ListingForm />
      </div>
    </div>
  );
}