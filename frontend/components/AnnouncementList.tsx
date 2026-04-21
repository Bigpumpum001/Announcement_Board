"use client";
import React from "react";
import { toast } from "sonner";
import {
  useAnnouncements,
  useDeleteAnnouncement,
  useUpdateAnnouncement,
} from "@/hooks/useAnnouncements";
import AnnouncementCard from "./AnnouncementCard";
import { Button } from "./ui/button";
function AnnouncementList() {
  const { data, isLoading, isError, refetch } = useAnnouncements();
  const { mutate: deleteAnnouncement, isPending: isDeleting } =
    useDeleteAnnouncement();
  const { mutate: updateAnnouncement, isPending: isUpdateding } =
    useUpdateAnnouncement();
  const handleDelete = (id: string): void => {
    deleteAnnouncement(id, {
      onSuccess: () => toast.success("Announcement deleted"),
      onError: () => toast.error("Failed to delete announcement"),
    });
  };
  if (isLoading)
    return <div className="space-y-3 sm:space-y-4">Loading...</div>;
  if (isError)
    return (
      <div className="space-y-3 px-4 py-10 text-center sm:py-12">
        <p className="text-sm font-medium text-red-500 sm:text-base">
          Failed to load announcements
        </p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );

  if (!data || data.length === 0) {
    return (
      <div className="px-4 py-10 text-center sm:py-12">
        <p className="text-sm text-gray-400 sm:text-base">
          No announcements yet
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {data.map((announcement) => (
        <AnnouncementCard
          key={announcement.id}
          announcement={announcement}
          onDelete={handleDelete}
          onUpdate={(id, payload) => {
            updateAnnouncement(
              { id, payload },
              { onSuccess: () => toast.success("Updated successfully") },
            );
          }}
          isDeleting={isDeleting || isUpdateding}
        />
      ))}
    </div>
  );
}

export default AnnouncementList;
