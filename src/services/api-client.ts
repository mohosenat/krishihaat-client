import { authClient } from "@/lib/auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface RequestOptions extends RequestInit {
  params?: object;
}

const apiClient = async <T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { params, headers, ...fetchOptions } = options;

  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const baseUrl = API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/i, "");
  const path = `/api${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  const url = new URL(
    `${baseUrl}${path}`,
    typeof window !== "undefined" ? window.location.origin : "http://localhost",
  );

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  let accessToken: string | undefined;
  try {
    const tokenResult = await authClient.token();
    accessToken = tokenResult.data?.token;
  } catch {
    // Public API requests should still work without an authenticated session.
  }

  const response = await fetch(url.toString(), {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    credentials: "include",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      (data as { message?: string }).message || "Something went wrong",
    );
  }

  return data as T;
};

export default apiClient;
