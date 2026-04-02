export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  lookingFor: string;
  source: 'intent-popup' | 'website';
  createdAt: Date;
}