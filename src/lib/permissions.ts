import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";

const statement = {
  ...defaultStatements,
  stage: ["create"],
  subject: ["create"],
  section: ["create"],
  classroom: ["create"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  subject: ["create"],
  stage: ["create"],
  section: ["create"],
  classroom: ["create"],
  ...adminAc.statements,
});

export const teacher = ac.newRole({
  subject: ["create"],
  stage: [],
  section: [],
  classroom: [],
});

export const students = ac.newRole({
  subject: [],
  stage: [],
  section: [],
  classroom: [],
});

export const representative = ac.newRole({
  subject: [],
  stage: [],
  section: [],
  classroom: [],
});
