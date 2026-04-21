import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAnnouncement,
  deleteAnnouncement,
  updateAnnouncement,
  fetchAnnouncements,
} from "@/lib/api";

import type {
  CreateAnnouncementPayload,
  UpdateAnnouncementPayload,
} from "@/types/annoucement";

const ANNOUNCEMENTS_KEY = ["announcements"];

export function useAnnouncements(){
    return useQuery({
        queryKey: ANNOUNCEMENTS_KEY,
        queryFn:fetchAnnouncements
    })
}
export function useCreateAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateAnnouncementPayload) =>
      createAnnouncement(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ANNOUNCEMENTS_KEY });
    },
  });
}

export function useUpdateAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateAnnouncementPayload;
    }) => updateAnnouncement(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ANNOUNCEMENTS_KEY });
    },
  });
}

export function useDeleteAnnouncement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteAnnouncement(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ANNOUNCEMENTS_KEY });
    },
  });
}
