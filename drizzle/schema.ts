

import { relations } from "drizzle-orm";
import {int,mysqlTable,text,varchar,timestamp,mysqlEnum, year} from "drizzle-orm/mysql-core";
import { datetime } from "drizzle-orm/singlestore-core";
import { string } from "zod";

export const users = mysqlTable("users",{
    id:int("id").autoincrement().primaryKey(),
    name:varchar("name",{length:255}).notNull(),
    username:varchar("username",{length:255}).unique().notNull(),
    password:text("password").notNull(),
    email:varchar("email",{length:255}).notNull().unique(),
    phoneNumber:varchar("phone_number",{length:255}),
    role:mysqlEnum("role",["admin","applicant","employee"]).default(
        "applicant"
    ),
    deletedAt:timestamp("deleted_at"),
    created_At:timestamp("created_at").defaultNow().notNull(),
    updatedAt:timestamp("updated_at").defaultNow().onUpdateNow().notNull()
})


export const sessions = mysqlTable("sessions",{
    id:varchar("id",{length:255}).primaryKey(),
    userId:int("user_id").notNull().references(()=> users.id ,{onDelete:"cascade"}),
    userAgent:text("user_agent").notNull(),
    ip:varchar("ip",{length:255}).notNull(),
    expiresAt:timestamp("expires_at").notNull(),
    createdAt:timestamp("created_at").defaultNow().notNull(),
    updatedAt:timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const  employee = mysqlTable("employee",{
    id:int("id")
    .primaryKey()
    .references(()=> users.id,{onDelete:"cascade"}),

    name:varchar("name",{length:255}),
    description:text("description"),
    avatarUrl:text("avatar_url"),
    bannerImageUrl:text("banner_image_url"),
    organizationType:varchar("organization_type",{length:100}),
    teamSize:varchar("team_size",{length:50}),
    yearOfEstablishment:year("year_of_establishment"),
    websiteUrl:varchar("website_url",{length:255}),
    location:varchar("location",{length:255}),

    deletedAt:timestamp("deleted_at",{mode:"string"}),
    createdAt:timestamp("created_at",{mode:"string"}).defaultNow().notNull(),
    updatedAt:timestamp("updated_at",{mode:"string"}).defaultNow().notNull(),
});


export const applicant = mysqlTable("applicant",{
    id:int("id")
    .primaryKey()
    .references(()=> users.id,{onDelete:"cascade"}),

    biography:text("biography"),
    dateOfBirth:timestamp("date_of_birth",{mode:"string"}),
    nationality:varchar("nationality",{length:100}),

    maritalStatus:mysqlEnum("marital_status",["single","married","divorced"]),

    gender:mysqlEnum("gender",["male","female","other"]),

    education:mysqlEnum("education",[
        "none",
        "high_school",
        "undergraduate",
        "masters",
        "phd",
    ]),

    experience:text("experience"),
    websiteUrl:varchar("website_url",{length:255}),
    location:varchar("location",{length:255}),

    deletedAt:timestamp("deleted_at",{mode:"string"}),
    createdAt:timestamp("created_at",{mode:"string"}).defaultNow().notNull(),
    updatedAt:timestamp("updated_at",{mode:"string"}).defaultNow().notNull(),
});

//Relations

export const usersRelations = relations(users,({one,many})=>({
    //One user have One Employee Profile

    employee:one(employee,{
        fields:[users.id],
        references:[employee.id]
    }),

    //One user have Only One applicant Profile
    applicant:one(applicant,{
        fields:[users.id],
        references:[applicant.id],
    }),

    //One User Many Sessions
    sessions:many(sessions)
}));

export const sessionsRelations = relations(sessions,({one})=>({
    user:one(users,{
        fields:[sessions.id],
        references:[users.id],
    })
}));