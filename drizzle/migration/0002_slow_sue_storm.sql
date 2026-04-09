CREATE TABLE `employee` (
	`id` int NOT NULL,
	`name` varchar(255),
	`description` text,
	`avatar_url` text,
	`banner_image_url` text,
	`organization_type` varchar(100),
	`team_size` varchar(50),
	`year_of_establishment` year,
	`website_url` varchar(255),
	`location` varchar(255),
	CONSTRAINT `employee_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `employee` ADD CONSTRAINT `employee_id_users_id_fk` FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;