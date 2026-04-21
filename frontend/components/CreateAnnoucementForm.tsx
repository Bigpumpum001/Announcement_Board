"use client";
import React, { useState } from "react";
import { toast } from "sonner";
import { useCreateAnnouncement } from "@/hooks/useAnnouncements";
import {
  announcementSchema,
  CreateAnnouncementPayload,
  type FormError,
} from "@/types/annoucement";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface FormState {
  title: string;
  body: string;
  author: string;
  pinned: boolean;
}

const INITIAL_FORM: FormState = {
  title: "",
  body: "",
  author: "",
  pinned: false,
};

function CreateAnnoucementForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormError>({});
  const { mutate: createAnnouncement, isPending } = useCreateAnnouncement();

  const handleSubmit = () => {
    const result = announcementSchema.safeParse(form);

    if (!result.success) {
      const formattedErrors: FormError = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof CreateAnnouncementPayload;
        formattedErrors[field] = issue.message;
      });

      setErrors(formattedErrors);
      return;
    }

    createAnnouncement(result.data, {
      onSuccess: () => {
        setForm(INITIAL_FORM);
        setErrors({});
        toast.success("Announcement created!");
      },
      onError: () => toast.error("Failed to create announcement"),
    });
  };
  return (
    <Card className="bg-white">
      <CardHeader className="px-4 pb-2 sm:px-6">
        <CardTitle className="text-sm font-semibold text-gray-900 sm:text-base">
          New Announcement
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="space-y-1">
          <Label htmlFor="title" className="text-sm">
            Title
          </Label>
          <Input
            id="title"
            placeholder="Announcement title"
            value={form.title}
            className="text-sm"
            onChange={(e) => {
              setForm({ ...form, title: e.target.value });
              if (errors.title) setErrors({ ...errors, title: undefined });
            }}
          />
          {errors.title && (
            <p className="text-xs text-red-500">{errors.title}</p>
          )}
        </div>

        <div className="space-y-1">
          <Label htmlFor="body" className="text-sm">
            Body
          </Label>
          <Textarea
            id="body"
            placeholder="Announcement details..."
            rows={3}
            value={form.body}
            className="resize-none text-sm sm:resize-y"
            onChange={(e) => {
              setForm({ ...form, body: e.target.value });
              if (errors.body) setErrors({ ...errors, body: undefined });
            }}
          />
          {errors.body && <p className="text-xs text-red-500">{errors.body}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="author" className="text-sm">
            Author
          </Label>
          <Input
            id="author"
            placeholder="Your name"
            value={form.author}
            className="text-sm"
            onChange={(e) => {
              setForm({ ...form, author: e.target.value });
              if (errors.author) setErrors({ ...errors, author: undefined });
            }}
          />
          {errors.author && (
            <p className="text-xs text-red-500">{errors.author}</p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Switch
            id="pinned"
            checked={form.pinned}
            onCheckedChange={(checked) => setForm({ ...form, pinned: checked })}
          />
          <Label htmlFor="pinned" className="cursor-pointer text-sm">
            Pin this announcement
          </Label>
        </div>

        <Button
          className="w-full bg-indigo-600 text-sm hover:bg-indigo-700 sm:text-base"
          onClick={handleSubmit}
          disabled={isPending}
        >
          {isPending ? "Creating..." : "Create Announcement"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default CreateAnnoucementForm;
