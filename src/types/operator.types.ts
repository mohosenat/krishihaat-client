import type { Batch, BatchStatus } from "./batch.types";

export interface OperatorProfile {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "user" | "operator" | "admin";
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified: boolean;
  createdAt?: string;
}

export interface OperatorStats {
  totalBatches: number;
  openBatches: number;
  totalKgSold: number;
  totalRevenue: number;
  monthlyRevenue: {
    month: string;
    revenue: number;
  }[];
  revenueByCategory: {
    category: string;
    revenue: number;
  }[];
}

export interface CropOption {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
}

export interface OperatorOrder {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  tranId: string;
  createdAt: string;
}

export interface BatchOrderSummary {
  totalOrders: number;
  totalKgSold: number;
  kgLeft: number;
  revenue: number;
}

export type { Batch, BatchStatus };
