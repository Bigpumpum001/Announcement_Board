"use client";

import { Pencil, Pin, PinOff, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  updateAnnouncementSchema,
  type Announcement,
  type UpdateAnnouncementPayload,
} from "@/types/annoucement";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";

interface AnnouncementCardProps {
  announcement: Announcement;
  onDelete: (id: string) => void;
  isDeleting: boolean;
  onUpdate: (id: string, payload: UpdateAnnouncementPayload) => void;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function AnnouncementCard({
  announcement,
  onDelete,
  onUpdate,
  isDeleting,
}: AnnouncementCardProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: announcement.title,
    author: announcement.author,
    body: announcement.body,
    pinned: announcement.pinned,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleDeleteClick = async (): Promise<void> => {
    const result = await Swal.fire({
      title: "Delete Announcement?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      onDelete(announcement.id);
    }
  };

  const handleSave = () => {
    const result = updateAnnouncementSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    onUpdate(announcement.id, { ...result.data, pinned: announcement.pinned });
    setOpen(false);
  };

  const handleTogglePinned = () => {
    onUpdate(announcement.id, {
      pinned: !announcement.pinned,
    });
  };
  return (
    <>
      <Card
        className={`relative transition-all ${
          announcement.pinned
            ? "border-l-4 border-l-amber-400 bg-amber-50"
            : "bg-white"
        }`}
      >
        <CardHeader className="px-4 sm:px-6">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col flex-wrap gap-1 sm:flex-row sm:items-center sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                className={`h-8 w-8 shrink-0 ${announcement.pinned ? "text-amber-500" : "text-gray-300"}`}
                onClick={handleTogglePinned}
                disabled={isDeleting}
              >
                {announcement.pinned ? (
                  <Pin className="h-4 w-4 fill-current" />
                ) : (
                  <PinOff className="h-4 w-4" />
                )}
              </Button>
              <h2 className="wrap-break-words text-sm leading-tight font-semibold text-gray-900 sm:text-lg">
                {announcement.title}
              </h2>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(true)}
                disabled={isDeleting}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 text-gray-400 hover:text-red-500"
                onClick={handleDeleteClick}
                disabled={isDeleting}
                aria-label="Delete announcement"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pb-4 sm:px-6">
          <p className="wrap-break-words text-xs leading-relaxed text-gray-600 sm:text-base">
            {announcement.body}
          </p>
          <p className="text-xs text-gray-400">
            {announcement.author} · {formatDate(announcement.createdAt)}
          </p>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center">
              <p className="text-xl">Edit Announcement</p>
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <p className="font-medium">Title</p>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Title"
              className="rounded-md"
            />
            {errors.title && (
              <p className="text-xs text-red-500">{errors.title}</p>
            )}

            <p className="font-medium">Body</p>
            <Textarea
              value={form.body}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
              placeholder="Body"
              className="rounded-md"
            />
            {errors.body && (
              <p className="text-xs text-red-500">{errors.body}</p>
            )}

            <p className="font-medium">Author</p>
            <Input
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              placeholder="Author"
              className="rounded-md"
            />
            {errors.author && (
              <p className="text-xs text-red-500">{errors.author}</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
