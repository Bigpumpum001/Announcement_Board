import { z } from "zod";

export const announcementSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(255),
  body: z.string().trim().min(1, "Body is required"),
  author: z.string().trim().min(1, "Author is required").max(100),
  pinned: z.boolean().default(false),
});

export type CreateAnnouncementPayload = z.infer<typeof announcementSchema>;

export const updateAnnouncementSchema = announcementSchema.partial();
export type UpdateAnnouncementPayload = z.infer<typeof updateAnnouncementSchema>;

export interface Announcement extends CreateAnnouncementPayload {
  id: string;
  createdAt: string; 
}

export interface DeleteAnnouncementResponse {
  message: string;
}

export type FormError = Partial<Record<keyof CreateAnnouncementPayload, string>>;