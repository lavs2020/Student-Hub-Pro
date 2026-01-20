import { pgTable, text, serial, integer, numeric, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  age: integer("age").notNull(),
  course: text("course").notNull(),
  enrollmentDate: date("enrollment_date").notNull(),
  gpa: numeric("gpa", { precision: 3, scale: 2 }),
});

export const insertStudentSchema = createInsertSchema(students).omit({ id: true });

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
