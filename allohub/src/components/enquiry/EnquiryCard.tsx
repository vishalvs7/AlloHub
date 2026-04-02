import { Enquiry } from '@/types/enquiry';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

interface EnquiryCardProps {
  enquiry: Enquiry;
}

export function EnquiryCard({ enquiry }: EnquiryCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'dead':
        return 'error';
      default:
        return 'warning';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'dead':
        return 'Closed';
      default:
        return 'Pending';
    }
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900 mb-1">
            {enquiry.listingTitle}
          </h3>
          <p className="text-gray-600 text-sm mb-2 line-clamp-2">
            {enquiry.message}
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
            <span>📞 {enquiry.buyerPhone}</span>
            <span>📧 {enquiry.buyerEmail}</span>
            <span>📅 {new Date(enquiry.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        <div>
          <Badge variant={getStatusVariant(enquiry.status)}>
            {getStatusText(enquiry.status)}
          </Badge>
        </div>
      </div>
    </Card>
  );
}