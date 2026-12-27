export type AdminRole = "user" | "operator" | "admin";
export type AdminBatchStatus =
  | "open"
  | "dispatched"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "VALID" | "FAILED" | "CANCELLED";

export type AdminOrderStatus =
  | "pending"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "failed"
  | "cancelled";

export interface AdminOverview {
  totalUsers: number;
  totalOperators: number;
  waitingForVerification: number;
  totalBatches: number;
  totalRevenue: number;

  revenueByCategory: {
    category: string;
    revenue: number;
  }[];

  ordersByStatus: {
    status: AdminOrderStatus;
    count: number;
  }[];

  batchesByStatus: {
    status: AdminBatchStatus;
    count: number;
  }[];

  monthlyRevenue: {
    month: string;
    revenue: number;
  }[];

  topFarmersByRevenue: {
    operatorEmail: string;
    operatorName: string;
    revenue: number;
    validPayments: number;
  }[];
}

export interface AdminUser {
  _id: string;
  name?: string;
  email?: string;
  image?: string;
  role?: AdminRole;
  district?: string;
  isVerified?: boolean;
  createdAt?: string;
}

export interface AdminCrop {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
  createdAt?: string;
}

export interface AdminBatch {
  _id: string;
  title: string;
  cropName: string;
  image: string;
  operatorName: string;
  operatorEmail: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  soldKg: number;
  pricePerKg: number;
  status: AdminBatchStatus;
}

export interface AdminPayment {
  _id: string;
  tranId: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  cardType?: string;
  createdAt: string;
}

export interface AdminTransactionsResult {
  payments: AdminPayment[];
  totalValidRevenue: number;
}
