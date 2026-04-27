import { apiClient } from "@/lib/api-client";
import {
  Contact,
  ContactPayload,
  ContactsListResponse,
  ContactsQueryParams,
} from "@/types/contacts";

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

export async function getContacts(
  params: ContactsQueryParams,
  auth?: DevAuthHeaders
): Promise<ContactsListResponse> {
  const { data } = await apiClient.get<ContactsListResponse>("/contacts", {
    params: {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      status: params.status && params.status !== "all" ? params.status : undefined,
      q: params.q || undefined,
    },
    headers: buildHeaders(auth),
  });
  return data;
}

export async function getContactById(id: string, auth?: DevAuthHeaders): Promise<Contact> {
  const { data } = await apiClient.get<Contact>(`/contacts/${id}`, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function createContact(payload: ContactPayload, auth?: DevAuthHeaders): Promise<Contact> {
  const { data } = await apiClient.post<Contact>("/contacts", payload, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function updateContact(
  id: string,
  payload: Partial<ContactPayload>,
  auth?: DevAuthHeaders
): Promise<Contact> {
  const { data } = await apiClient.put<Contact>(`/contacts/${id}`, payload, {
    headers: buildHeaders(auth),
  });
  return data;
}

export async function deleteContact(id: string, auth?: DevAuthHeaders): Promise<void> {
  await apiClient.delete(`/contacts/${id}`, {
    headers: buildHeaders(auth),
  });
}
