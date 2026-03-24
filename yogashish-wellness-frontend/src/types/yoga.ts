export type MembershipType = "basic" | "premium" | "unlimited";
export type BookingStatus = "confirmed" | "cancelled" | "completed" | "pending";
export type NotificationStatus = "unread" | "read";
export type ClassStatus = "scheduled" | "ongoing" | "completed" | "cancelled";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type PaymentMethod = "card" | "cash" | "bank_transfer" | "upi";
export type ReportType = "financial" | "attendance" | "membership" | "general";

export interface InstructorProfile {
  id: string;
  user_id: string;
  bio: string | null;
  specialty: string | null;
  created_at: string;
  updated_at: string;
}

export interface StudentProfile {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Membership {
  id: string;
  user_id: string;
  type: MembershipType;
  price: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface YogaPlan {
  id: string;
  student_id: string;
  plan_details: string;
  poses: string[];
  difficulty: DifficultyLevel;
  duration: number;
  created_at: string;
  updated_at: string;
}

export interface ClassSession {
  id: string;
  class_name: string;
  description: string | null;
  date: string;
  time: string;
  duration_minutes: number;
  max_capacity: number;
  current_capacity: number;
  status: ClassStatus;
  instructor_id: string | null;
  created_at: string;
  updated_at: string;
  instructor?: {
    full_name: string | null;
  };
}

export interface Booking {
  id: string;
  student_id: string;
  class_id: string;
  booking_date: string;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
  class_session?: ClassSession;
  student?: {
    full_name: string | null;
  };
}

export interface Attendance {
  id: string;
  booking_id: string;
  marked_at: string;
  marked_by: string | null;
  is_present: boolean;
}

export interface Payment {
  id: string;
  student_id: string;
  membership_id: string | null;
  amount: number;
  date: string;
  method: PaymentMethod;
  receipt_url: string | null;
  created_at: string;
  student?: {
    full_name: string | null;
  };
  membership?: Membership;
}

export interface Notification {
  id: string;
  recipient_id: string;
  type: string;
  message: string;
  date: string;
  status: NotificationStatus;
  created_at: string;
}

export interface Report {
  id: string;
  type: ReportType;
  generated_by: string | null;
  generation_date: string;
  data: Record<string, unknown> | null;
  created_at: string;
}

export interface ClassRating {
  id: string;
  class_id: string;
  student_id: string;
  rating: number;
  feedback: string | null;
  created_at: string;
  student?: {
    full_name: string | null;
  };
  class_session?: ClassSession;
}

export interface StudentStats {
  classesAttended: number;
  hoursPracticed: number;
  currentStreak: number;
  achievements: number;
}

export interface InstructorStats {
  totalStudents: number;
  classesThisWeek: number;
  avgRating: number;
  hoursTaught: number;
}

export interface AdminStats {
  totalStudents: number;
  activeClasses: number;
  revenue: number;
  instructors: number;
}
