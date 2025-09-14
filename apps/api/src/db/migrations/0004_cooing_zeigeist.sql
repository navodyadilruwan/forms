CREATE TABLE "hotel_reviews_and_ratings" (
	"id" text PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"hotel_id" text,
	"room_id" text,
	"restaurant_id" text,
	"user_id" text,
	"organization_id" text,
	"rating" text NOT NULL,
	"review_title" varchar(255),
	"review_positive_text" text,
	"review_negative_text" text,
	"review_date" date,
	"Property_response" text,
	"stay_date" timestamp,
	"response" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "hotel_reviews_and_ratings" ADD CONSTRAINT "hotel_reviews_and_ratings_hotel_id_hotels_id_fk" FOREIGN KEY ("hotel_id") REFERENCES "public"."hotels"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hotel_reviews_and_ratings" ADD CONSTRAINT "hotel_reviews_and_ratings_room_id_rooms_id_fk" FOREIGN KEY ("room_id") REFERENCES "public"."rooms"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hotel_reviews_and_ratings" ADD CONSTRAINT "hotel_reviews_and_ratings_restaurant_id_restaurants_id_fk" FOREIGN KEY ("restaurant_id") REFERENCES "public"."restaurants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hotel_reviews_and_ratings" ADD CONSTRAINT "hotel_reviews_and_ratings_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hotel_reviews_and_ratings" ADD CONSTRAINT "hotel_reviews_and_ratings_organization_id_organization_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;