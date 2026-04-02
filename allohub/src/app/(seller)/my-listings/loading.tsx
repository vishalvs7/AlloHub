export default function ListingsLoading() {
  return (
    <div className="text-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02074C] mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading your products...</p>
    </div>
  );
}