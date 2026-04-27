export type ContactStatus = "lead" | "prospect" | "customer" | "churned" | "partner";

export interface ContactCompany {
  _id: string;
  name: string;
  logo?: string;
}

export interface ContactOwner {
  _id: string;
  name: string;
  avatar?: string;
  email?: string;
}

export interface Contact {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: ContactCompany;
  owner?: ContactOwner;
  status: ContactStatus;
  tags?: string[];
  linkedIn?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactsListResponse {
  data: Contact[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  status?: ContactStatus;
  linkedIn?: string;
  notes?: string;
}

export interface ContactsQueryParams {
  page?: number;
  limit?: number;
  status?: ContactStatus | "all";
  q?: string;
}
