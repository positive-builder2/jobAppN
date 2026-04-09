CREATE TABLE `applicant` (
	`id` int NOT NULL,
	`biography` text,
	`date_of_birth` timestamp,
	`nationality` varchar(100),
	`marital_status` enum('single','married','divorced'),
	`gender` enum('male','female','other'),
	`education` enum('none','high_school','undergraduate','masters','phd'),
	`experience` text,
	`website_url` varchar(255),
	`location` varchar(255),
	`deleted_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `applicant_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `employee` ADD `deleted_At` timestamp;--> statement-breakpoint
ALTER TABLE `employee` ADD `created_at` timestamp DEFAULT (now()) NOT NULL;--> statement-breakpoint
ALTER TABLE `employee` ADD `updated_at` timestamp DEFAULT (now()) NOT NULL;--> statement-breakpoint
ALTER TABLE `applicant` ADD CONSTRAINT `applicant_id_users_id_fk` FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;