import apiClient from "./api-client";
import type { Batch, BatchListResponse } from "@/types/batch.types";

export interface GetBatchesParams {
  search?: string;
  category?: string;
  district?: string;
  availability?: "available" | "sold-out";
  sort?: "price-asc" | "price-desc" | "harvest-asc" | "newest";
  page?: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const getAllBatches = async (
  params?: GetBatchesParams,
): Promise<BatchListResponse> => {
  const response = await apiClient<ApiResponse<BatchListResponse>>("/batches", {
    method: "GET",
    params,
  });

  return response.data;
};

const getBatchById = async (id: string): Promise<Batch> => {
  const response = await apiClient<ApiResponse<Batch>>(`/batches/${id}`, {
    method: "GET",
  });

  return response.data;
};

const getBatchCategories = async (): Promise<string[]> => {
  const response = await apiClient<ApiResponse<string[]>>(
    "/batches/categories",
    {
      method: "GET",
    },
  );

  return response.data;
};

const getBatchDistricts = async (): Promise<string[]> => {
  const response = await apiClient<ApiResponse<string[]>>(
    "/batches/districts",
    {
      method: "GET",
    },
  );

  return response.data;
};

export const batchService = {
  getAllBatches,
  getBatchById,
  getBatchCategories,
  getBatchDistricts,
};
