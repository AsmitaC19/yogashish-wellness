export type User = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "student" | "instructor" | "pending_instructor";
  status?: "active" | "inactive";
};

export type InstructorRequest = {
  _id: string;
  name: string;
  email: string;
  role: "pending_instructor" | "rejected_instructor" | "instructor";
  createdAt: string;
  updatedAt: string;
};

export interface Membership {
  _id: string;
  name: string;
  price: number;
  duration: "monthly" | "yearly";
  classes: "unlimited" | number;
  description?: string;
  subscribers: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export type CreateMembershipInput = Omit<
  Membership,
  "_id" | "subscribers" | "createdAt" | "updatedAt"
>;

export type Payment = {
  _id: string;
  userId: { name: string; email: string; _id: string };
  package: string;
  amount: number;
  createdAt: string;
  status: "completed" | "pending";
  method: string;
};

export type Report = {
  _id: string;
  type: string;
  generatedBy: string;
  createdAt: string;
};
