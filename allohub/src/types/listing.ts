export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  city: string;
  category: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateListingInput {
  title: string;
  description: string;
  price: number;
  city: string;
  category: string;
  images: string[];
}