export interface Seller {
  id: string;
  userId: string;
  businessName: string;
  gstNumber?: string;
  city: string;
  phone: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface SellerRegistrationInput {
  businessName: string;
  gstNumber?: string;
  city: string;
  phone: string;
  email: string;
}