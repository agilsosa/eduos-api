import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { teacher } from "./personnel";

export const academicYear = pgTable("academic_year", {
  id: text("id").primaryKey(),
  yearName: text("year_name").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  status: text("status").notNull().default("upcoming"), // active, completed, upcoming
  description: text("description"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const term = pgTable("term", {
  id: text("id").primaryKey(),
  termNumber: integer("term_number").notNull(),
  termName: text("term_name").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  academicYearId: text("academic_year_id")
    .notNull()
    .references(() => academicYear.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const gradeLevel = pgTable("grade_level", {
  id: text("id").primaryKey(),
  gradeName: text("grade_name").notNull(),
  educationalLevel: text("educational_level").notNull(), // elementary, middle, high_school
  gradeOrder: integer("grade_order").notNull(),
  minimumAge: integer("minimum_age"),
  maximumAge: integer("maximum_age"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const section = pgTable("section", {
  id: text("id").primaryKey(),
  sectionName: text("section_name").notNull(),
  gradeLevelId: text("grade_level_id")
    .notNull()
    .references(() => gradeLevel.id, { onDelete: "cascade" }),
  maxCapacity: integer("max_capacity").notNull(),
  currentEnrollment: integer("current_enrollment").default(0).notNull(),
  homeroomTeacherId: text("homeroom_teacher_id").references(() => teacher.id, {
    onDelete: "set null",
  }),
  academicYearId: text("academic_year_id")
    .notNull()
    .references(() => academicYear.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const subject = pgTable("subject", {
  id: text("id").primaryKey(),
  subjectName: text("subject_name").notNull(),
  subjectCode: text("subject_code").notNull().unique(),
  description: text("description"),
  creditHours: integer("credit_hours"),
  isMandatory: boolean("is_mandatory").default(true).notNull(),
  department: text("department"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});
