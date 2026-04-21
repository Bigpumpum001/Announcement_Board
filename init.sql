CREATE TABLE IF NOT EXISTS public.announcements
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    title character varying(255) NOT NULL,
    body text NOT NULL,
    author character varying(100) NOT NULL,
    pinned boolean NOT NULL DEFAULT false,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT announcements_pkey PRIMARY KEY (id)
);

CREATE INDEX IF NOT EXISTS idx_announcements_pinned_created
    ON public.announcements USING btree
    (pinned DESC NULLS FIRST, created_at DESC NULLS FIRST);