import { apiClient } from "@/lib/api-client";
import {
  Company,
  CompanyPayload,
  CompaniesListResponse,
  CompaniesQueryParams,
} from "@/types/companies";

interface DevAuthHeaders {
  userId?: string;
  role?: string;
}

function buildHeaders(auth?: DevAuthHeaders) {
  if (!auth?.userId || !auth?.role) return undefined;
  return {
    "x-dev-user-id": auth.userId,
    "x-dev-user-role": auth.role,
  };
}

export async function getCompanies(
  params: CompaniesQueryParams,
  auth?: DevAuthHeaders
): Promise<CompaniesListResponse> {
  const { data } = await apiClient.get<CompaniesListResponse>("/companies", {
    params: {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      size: params.size && params.size !== "all" ? params.size : undefined,
      industry: params.industry || undefined,
      q: params.q || undefined,
    },
    headers: buildHeaders(auth),
  });
  return data;
}

export async function getCompanyById(id: string, auth?: DevAuthHeaders): Promise<Company> {
  const { data } = await apiClient.get<Company>(`/companies/${id}`, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function createCompany(payload: CompanyPayload, auth?: DevAuthHeaders): Promise<Company> {
  const { data } = await apiClient.post<Company>("/companies", payload, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function updateCompany(
  id: string,
  payload: Partial<CompanyPayload>,
  auth?: DevAuthHeaders
): Promise<Company> {
  const { data } = await apiClient.put<Company>(`/companies/${id}`, payload, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function deleteCompany(id: string, auth?: DevAuthHeaders): Promise<void> {
  await apiClient.delete(`/companies/${id}`, {
    headers: buildHeaders(auth),
  });
}
