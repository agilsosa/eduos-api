import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { academicYear, section, subject, term } from "./academic";
import { teacher } from "./personnel";

export const classroom = pgTable("classroom", {
  id: text("id").primaryKey(),
  roomNumber: text("room_number").notNull(),
  roomName: text("room_name"),
  capacity: integer("capacity").notNull(),
  floorLevel: integer("floor_level"),
  building: text("building"),
  roomType: text("room_type").default("standard").notNull(), // standard, laboratory, gymnasium, etc.
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const institutionSchedule = pgTable("institution_schedule", {
  id: text("id").primaryKey(),
  dayOfWeek: integer("day_of_week").notNull(), // 0=Sunday, 1=Monday, etc.
  openingTime: text("opening_time").notNull(), // HH:MM format
  closingTime: text("closing_time").notNull(), // HH:MM format
  isSchoolDay: boolean("is_school_day").default(true).notNull(),
  academicYearId: text("academic_year_id")
    .notNull()
    .references(() => academicYear.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const classSchedule = pgTable("class_schedule", {
  id: text("id").primaryKey(),
  subjectId: text("subject_id")
    .notNull()
    .references(() => subject.id, { onDelete: "cascade" }),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teacher.id, { onDelete: "cascade" }),
  classroomId: text("classroom_id")
    .notNull()
    .references(() => classroom.id, { onDelete: "cascade" }),
  sectionId: text("section_id")
    .notNull()
    .references(() => section.id, { onDelete: "cascade" }),
  dayOfWeek: integer("day_of_week").notNull(),
  periodNumber: integer("period_number").notNull(),
  startTime: text("start_time").notNull(), // HH:MM format
  endTime: text("end_time").notNull(), // HH:MM format
  academicYearId: text("academic_year_id")
    .notNull()
    .references(() => academicYear.id, { onDelete: "cascade" }),
  termId: text("term_id").references(() => term.id, { onDelete: "set null" }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const teacherAvailability = pgTable("teacher_availability", {
  id: text("id").primaryKey(),
  teacherId: text("teacher_id")
    .notNull()
    .references(() => teacher.id, { onDelete: "cascade" }),
  dayOfWeek: integer("day_of_week").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  location: text("location").default("on_campus").notNull(), // on_campus, off_campus, remote
  notes: text("notes"),
  isAvailable: boolean("is_available").default(true).notNull(),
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
