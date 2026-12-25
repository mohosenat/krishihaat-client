import apiClient from "./api-client";
import type {
  OperatorProfile,
  OperatorStats,
  CropOption,
  OperatorOrder,
} from "@/types/operator.types";
import type { Batch } from "@/types/batch.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const getMyProfile = async () => {
  const response = await apiClient<ApiResponse<OperatorProfile>>("/users/me");
  return response.data;
};

const updateMyProfile = async (payload: Partial<OperatorProfile>) => {
  const response = await apiClient<ApiResponse<OperatorProfile>>("/users/me", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  return response.data;
};

const getStats = async () => {
  const response = await apiClient<ApiResponse<OperatorStats>>("/batches/stats");
  return response.data;
};

const getMyBatches = async () => {
  const response = await apiClient<ApiResponse<Batch[]>>("/batches/my-batches");
  return response.data;
};

const getActiveCrops = async () => {
  const response = await apiClient<ApiResponse<CropOption[]>>("/crops/active");
  return response.data;
};

const createBatch = async (payload: Record<string, unknown>) => {
  const response = await apiClient<ApiResponse<Batch>>("/batches", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return response.data;
};

const updateBatch = async (id: string, payload: Record<string, unknown>) => {
  const response = await apiClient<ApiResponse<Batch>>(`/batches/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  return response.data;
};

const deleteBatch = async (id: string) => {
  return apiClient<ApiResponse<null>>(`/batches/${id}`, { method: "DELETE" });
};

const updateBatchStatus = async (
  id: string,
  status: "dispatched" | "delivered" | "cancelled",
) => {
  const response = await apiClient<ApiResponse<Batch>>(`/batches/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return response.data;
};

const getBatchOrders = async (id: string) => {
  const response = await apiClient<ApiResponse<OperatorOrder[]>>(
    `/orders/batch/${id}`,
  );
  return response.data;
};

export const operatorService = {
  getMyProfile,
  updateMyProfile,
  getStats,
  getMyBatches,
  getActiveCrops,
  createBatch,
  updateBatch,
  deleteBatch,
  updateBatchStatus,
  getBatchOrders,
};
