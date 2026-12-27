import apiClient from "./api-client";
import type { Batch } from "@/types/batch.types";

export interface BuyerOrder {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status:
    | "pending"
    | "confirmed"
    | "dispatched"
    | "delivered"
    | "failed"
    | "cancelled";
  paymentStatus: "unpaid" | "paid" | "refund_pending";
  tranId: string;
  stripeSessionId?: string;
  createdAt: string;
}
export interface BuyerPayment {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  stripeSessionId?: string;
  amount: number;
  currency: string;
  status: "VALID" | "FAILED" | "CANCELLED";
  cardType?: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  createdAt: string;
}
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
const getMyOrders = async () =>
  (await apiClient<ApiResponse<BuyerOrder[]>>("/orders/my")).data;
const getMyPayments = async () =>
  (await apiClient<ApiResponse<BuyerPayment[]>>("/payments/my")).data;
const createOrder = async (payload: {
  batchId: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
}) =>
  (
    await apiClient<ApiResponse<BuyerOrder>>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  ).data;
const createCheckout = async (orderId: string) =>
  (
    await apiClient<ApiResponse<{ sessionId: string; checkoutUrl: string }>>(
      "/payments/checkout",
      { method: "POST", body: JSON.stringify({ orderId }) },
    )
  ).data;
const getMyProfile = async () =>
  (
    await apiClient<
      ApiResponse<{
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
      }>
    >("/users/me")
  ).data;
export const userService = {
  getMyOrders,
  getMyPayments,
  createOrder,
  createCheckout,
  getMyProfile,
};
