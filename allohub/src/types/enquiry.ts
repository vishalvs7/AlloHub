export interface Enquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  message: string;
  status: 'pending' | 'approved' | 'dead';
  createdAt: Date;
}

export interface CreateEnquiryInput {
  listingId: string;
  listingTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}