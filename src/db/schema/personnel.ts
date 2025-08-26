import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const teacher = pgTable("teacher", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  employeeNumber: text("employee_number").unique(),
  specialization: text("specialization"),
  academicDegree: text("academic_degree"),
  certifications: text("certifications"),
  officePhone: text("office_phone"),
  yearsOfExperience: integer("years_of_experience"),
  hireDate: timestamp("hire_date"),
  employmentStatus: text("employment_status").default("active").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const student = pgTable("student", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  studentNumber: text("student_number").notNull().unique(),
  enrollmentDate: timestamp("enrollment_date").notNull(),
  medicalHistory: text("medical_history"),
  insuranceInformation: text("insurance_information"),
  transportationInfo: text("transportation_info"),
  academicStatus: text("academic_status").default("active").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const parent = pgTable("parent", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  relationshipType: text("relationship_type").notNull(), // father, mother, guardian, etc.
  occupation: text("occupation"),
  workplace: text("workplace"),
  preferredContactMethod: text("preferred_contact_method"), // email, phone, sms
  isPrimaryContact: boolean("is_primary_contact").default(false).notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const studentParents = pgTable("student_parent", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => student.id, { onDelete: "cascade" }),
  parentId: text("parent_id")
    .notNull()
    .references(() => parent.id, { onDelete: "cascade" }),
  relationshipType: text("relationship_type").notNull(),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
});
