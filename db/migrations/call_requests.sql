CREATE TABLE "call_requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"author_id" integer NOT NULL,
	"requester_id" integer NOT NULL,
	"requester_email" varchar(255) NOT NULL,
	"scheduled_date" date NOT NULL,
	"scheduled_time" time NOT NULL,
	"message" text,
	"status" varchar(50) DEFAULT 'pending',
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint