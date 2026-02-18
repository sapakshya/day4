import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"


export const posts = pgTable("posts", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    content: text("content").notNull(), 
    createdAt: timestamp("created_at").notNull().defaultNow(), 
}) 

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
})