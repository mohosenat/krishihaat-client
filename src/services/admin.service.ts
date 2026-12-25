import apiClient from "./api-client";
import type {
  AdminOverview,
  AdminUser,
  AdminCrop,
  AdminBatch,
  AdminTransactionsResult,
} from "@/types/admin.types";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const getOverview = async () => {
  const result = await apiClient<ApiResponse<AdminOverview>>("/admin/overview");
  return result.data;
};

const getUsers = async (role = "all") => {
  const result = await apiClient<ApiResponse<AdminUser[]>>("/admin/users", {
    params: { role },
  });
  return result.data;
};

const setOperatorVerification = async (id: string, isVerified: boolean) => {
  const result = await apiClient<ApiResponse<AdminUser>>(
    `/admin/users/${id}/verification`,
    { method: "PATCH", body: JSON.stringify({ isVerified }) },
  );
  return result.data;
};

const getCrops = async () => {
  const result = await apiClient<ApiResponse<AdminCrop[]>>("/crops");
  return result.data;
};

const createCrop = async (payload: Omit<AdminCrop, "_id" | "isActive" | "createdAt">) => {
  const result = await apiClient<ApiResponse<AdminCrop>>("/crops", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return result.data;
};

const updateCrop = async (id: string, payload: Partial<AdminCrop>) => {
  const result = await apiClient<ApiResponse<AdminCrop>>(`/crops/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  return result.data;
};

const deleteCrop = async (id: string) => {
  return apiClient<ApiResponse<null>>(`/crops/${id}`, { method: "DELETE" });
};

const getBatches = async (status = "all") => {
  const result = await apiClient<ApiResponse<AdminBatch[]>>("/admin/batches", {
    params: { status },
  });
  return result.data;
};

const getTransactions = async (status = "all") => {
  const result = await apiClient<ApiResponse<AdminTransactionsResult>>(
    "/admin/transactions",
    { params: { status } },
  );
  return result.data;
};

export const adminService = {
  getOverview,
  getUsers,
  setOperatorVerification,
  getCrops,
  createCrop,
  updateCrop,
  deleteCrop,
  getBatches,
  getTransactions,
};
