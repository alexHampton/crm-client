"use client";

import { useMemo } from "react";
import { useSession } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts,
  updateContact,
} from "@/lib/contacts-api";
import { ContactPayload, ContactsQueryParams } from "@/types/contacts";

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

export function useContacts(params: ContactsQueryParams) {
  const auth = useDevAuth();

  return useQuery({
    queryKey: ["contacts", params, auth.userId, auth.role],
    queryFn: () => getContacts(params, auth),
    enabled: Boolean(auth.userId && auth.role),
  });
}

export function useContact(id?: string) {
  const auth = useDevAuth();

  return useQuery({
    queryKey: ["contact", id, auth.userId, auth.role],
    queryFn: () => getContactById(id as string, auth),
    enabled: Boolean(id && auth.userId && auth.role),
  });
}

export function useCreateContact() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: (payload: ContactPayload) => createContact(payload, auth),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}

export function useUpdateContact() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<ContactPayload> }) =>
      updateContact(id, payload, auth),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      queryClient.setQueryData(["contact", data._id, auth.userId, auth.role], data);
    },
  });
}

export function useDeleteContact() {
  const queryClient = useQueryClient();
  const auth = useDevAuth();

  return useMutation({
    mutationFn: (id: string) => deleteContact(id, auth),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}
