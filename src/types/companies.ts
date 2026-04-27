export type CompanySize = "solo" | "small" | "medium" | "large" | "enterprise";

export interface CompanyOwner {
  _id: string;
  name: string;
  avatar?: string;
  email?: string;
}

export interface Company {
  _id: string;
  name: string;
  industry?: string;
  website?: string;
  size?: CompanySize;
  revenue?: number;
  phone?: string;
  tags?: string[];
  notes?: string;
  owner?: CompanyOwner;
  createdAt: string;
  updatedAt: string;
}

export interface CompaniesListResponse {
  data: Company[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface CompanyPayload {
  name: string;
  industry?: string;
  website?: string;
  size?: CompanySize;
  revenue?: number;
  phone?: string;
  notes?: string;
}

export interface CompaniesQueryParams {
  page?: number;
  limit?: number;
  size?: CompanySize | "all";
  industry?: string;
  q?: string;
}
