import axios from "axios";

import type {
  Announcement,
  CreateAnnouncementPayload,
  UpdateAnnouncementPayload,
  DeleteAnnouncementResponse,
} from "@/types/annoucement";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
  headers: { "Content-Type": "application/json" },
});


export async function fetchAnnouncements(): Promise<Announcement[]> {
  const { data } = await apiClient.get<Announcement[]>("/announcements");
  return data;
}

export async function createAnnouncement(
  payload: CreateAnnouncementPayload,
): Promise<Announcement> {
  const { data } = await apiClient.post<Announcement>(
    "/announcements",
    payload,
  );
  return data;
}
export async function updateAnnouncement(
  id: string,
  payload: UpdateAnnouncementPayload,
): Promise<Announcement> {
  const { data } = await apiClient.patch<Announcement>(
    `/announcements/${id}`,
    payload,
  );
  return data;
}
export async function deleteAnnouncement(
  id: string,
): Promise<DeleteAnnouncementResponse> {
  const { data } = await apiClient.delete(`/announcements/${id}`);
  return data;
}
