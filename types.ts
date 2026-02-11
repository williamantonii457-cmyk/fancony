
export enum UserRole {
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: string;
  imageUrl?: string;
  subTitle?: string;
  subServices?: string[];
}

export interface BudgetRequest {
  id: string;
  userId: string;
  userName: string;
  serviceType: string;
  description: string;
  status: 'PENDING' | 'IN_REVIEW' | 'APPROVED' | 'COMPLETED';
  createdAt: string;
  photoUrl?: string;
}

export type ViewState = 'SPLASH' | 'AUTH' | 'HOME' | 'ABOUT' | 'SERVICES' | 'BUDGET' | 'CONTACT' | 'PROFILE' | 'ADMIN' | 'FORGOT_PASSWORD';
