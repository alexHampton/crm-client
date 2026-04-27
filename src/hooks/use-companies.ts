"use client";

import { useMemo } from "react";
import { useSession } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCompany,
  deleteCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
} from "@/lib/companies-api";
import { CompaniesQueryParams, CompanyPayload } from "@/types/companies";

function useDevAuth() {
  const { data: session } = useSession();

  return useMemo(
    () => ({
      userId: session?.user?.id,
      role: session?.user?.role,
    }),
    [session?.user?.id, session?.user?.role]
  );
}

export function useCompanies(params: CompaniesQueryParams) {
  const auth = useDevAuth();

  return useQuery({
    queryKey: ["companies", params, auth.userId, auth.role],
    queryFn: () => getCompanies(params, auth),
    enabled: Boolean(auth.userId && auth.role),
  });
}

export function useCompany(id?: string) {
  const auth = useDevAuth();

  return useQuery({
    queryKey: ["company", id, auth.userId, auth.role],
    queryFn: () => getCompanyById(id as string, auth),
    enabled: Boolean(id && auth.userId && auth.role),
  });
}

export function useCreateCompany() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: (payload: CompanyPayload) => createCompany(payload, auth),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
    },
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<CompanyPayload> }) =>
      updateCompany(id, payload, auth),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      queryClient.setQueryData(["company", data._id, auth.userId, auth.role], data);
    },
  });
}

export function useDeleteCompany() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: (id: string) => deleteCompany(id, auth),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
    },
  });
}
