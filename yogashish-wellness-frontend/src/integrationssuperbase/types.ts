// export type Json =
//   | string
//   | number
//   | boolean
//   | null
//   | { [key: string]: Json | undefined }
//   | Json[]

// export type Database = {
//   // Allows to automatically instantiate createClient with right options
//   // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
//   __InternalSupabase: {
//     PostgrestVersion: "14.1"
//   }
//   public: {
//     Tables: {
//       attendance: {
//         Row: {
//           booking_id: string
//           id: string
//           is_present: boolean
//           marked_at: string
//           marked_by: string | null
//         }
//         Insert: {
//           booking_id: string
//           id?: string
//           is_present?: boolean
//           marked_at?: string
//           marked_by?: string | null
//         }
//         Update: {
//           booking_id?: string
//           id?: string
//           is_present?: boolean
//           marked_at?: string
//           marked_by?: string | null
//         }
//         Relationships: [
//           {
//             foreignKeyName: "attendance_booking_id_fkey"
//             columns: ["booking_id"]
//             isOneToOne: true
//             referencedRelation: "bookings"
//             referencedColumns: ["id"]
//           },
//         ]
//       }
//       bookings: {
//         Row: {
//           booking_date: string
//           class_id: string
//           created_at: string
//           id: string
//           status: Database["public"]["Enums"]["booking_status"]
//           student_id: string
//           updated_at: string
//         }
//         Insert: {
//           booking_date?: string
//           class_id: string
//           created_at?: string
//           id?: string
//           status?: Database["public"]["Enums"]["booking_status"]
//           student_id: string
//           updated_at?: string
//         }
//         Update: {
//           booking_date?: string
//           class_id?: string
//           created_at?: string
//           id?: string
//           status?: Database["public"]["Enums"]["booking_status"]
//           student_id?: string
//           updated_at?: string
//         }
//         Relationships: [
//           {
//             foreignKeyName: "bookings_class_id_fkey"
//             columns: ["class_id"]
//             isOneToOne: false
//             referencedRelation: "class_sessions"
//             referencedColumns: ["id"]
//           },
//         ]
//       }
//       class_ratings: {
//         Row: {
//           class_id: string
//           created_at: string
//           feedback: string | null
//           id: string
//           rating: number
//           student_id: string
//         }
//         Insert: {
//           class_id: string
//           created_at?: string
//           feedback?: string | null
//           id?: string
//           rating: number
//           student_id: string
//         }
//         Update: {
//           class_id?: string
//           created_at?: string
//           feedback?: string | null
//           id?: string
//           rating?: number
//           student_id?: string
//         }
//         Relationships: [
//           {
//             foreignKeyName: "class_ratings_class_id_fkey"
//             columns: ["class_id"]
//             isOneToOne: false
//             referencedRelation: "class_sessions"
//             referencedColumns: ["id"]
//           },
//         ]
//       }
//       class_sessions: {
//         Row: {
//           class_name: string
//           created_at: string
//           current_capacity: number
//           date: string
//           description: string | null
//           duration_minutes: number
//           id: string
//           instructor_id: string | null
//           max_capacity: number
//           status: Database["public"]["Enums"]["class_status"]
//           time: string
//           updated_at: string
//         }
//         Insert: {
//           class_name: string
//           created_at?: string
//           current_capacity?: number
//           date: string
//           description?: string | null
//           duration_minutes?: number
//           id?: string
//           instructor_id?: string | null
//           max_capacity?: number
//           status?: Database["public"]["Enums"]["class_status"]
//           time: string
//           updated_at?: string
//         }
//         Update: {
//           class_name?: string
//           created_at?: string
//           current_capacity?: number
//           date?: string
//           description?: string | null
//           duration_minutes?: number
//           id?: string
//           instructor_id?: string | null
//           max_capacity?: number
//           status?: Database["public"]["Enums"]["class_status"]
//           time?: string
//           updated_at?: string
//         }
//         Relationships: []
//       }
//       instructor_profiles: {
//         Row: {
//           bio: string | null
//           created_at: string
//           id: string
//           specialty: string | null
//           updated_at: string
//           user_id: string
//         }
//         Insert: {
//           bio?: string | null
//           created_at?: string
//           id?: string
//           specialty?: string | null
//           updated_at?: string
//           user_id: string
//         }
//         Update: {
//           bio?: string | null
//           created_at?: string
//           id?: string
//           specialty?: string | null
//           updated_at?: string
//           user_id?: string
//         }
//         Relationships: []
//       }
//       memberships: {
//         Row: {
//           created_at: string
//           end_date: string
//           id: string
//           is_active: boolean
//           price: number
//           start_date: string
//           type: Database["public"]["Enums"]["membership_type"]
//           updated_at: string
//           user_id: string
//         }
//         Insert: {
//           created_at?: string
//           end_date: string
//           id?: string
//           is_active?: boolean
//           price?: number
//           start_date?: string
//           type?: Database["public"]["Enums"]["membership_type"]
//           updated_at?: string
//           user_id: string
//         }
//         Update: {
//           created_at?: string
//           end_date?: string
//           id?: string
//           is_active?: boolean
//           price?: number
//           start_date?: string
//           type?: Database["public"]["Enums"]["membership_type"]
//           updated_at?: string
//           user_id?: string
//         }
//         Relationships: []
//       }
//       notifications: {
//         Row: {
//           created_at: string
//           date: string
//           id: string
//           message: string
//           recipient_id: string
//           status: Database["public"]["Enums"]["notification_status"]
//           type: string
//         }
//         Insert: {
//           created_at?: string
//           date?: string
//           id?: string
//           message: string
//           recipient_id: string
//           status?: Database["public"]["Enums"]["notification_status"]
//           type: string
//         }
//         Update: {
//           created_at?: string
//           date?: string
//           id?: string
//           message?: string
//           recipient_id?: string
//           status?: Database["public"]["Enums"]["notification_status"]
//           type?: string
//         }
//         Relationships: []
//       }
//       payments: {
//         Row: {
//           amount: number
//           created_at: string
//           date: string
//           id: string
//           membership_id: string | null
//           method: Database["public"]["Enums"]["payment_method"]
//           receipt_url: string | null
//           student_id: string
//         }
//         Insert: {
//           amount: number
//           created_at?: string
//           date?: string
//           id?: string
//           membership_id?: string | null
//           method?: Database["public"]["Enums"]["payment_method"]
//           receipt_url?: string | null
//           student_id: string
//         }
//         Update: {
//           amount?: number
//           created_at?: string
//           date?: string
//           id?: string
//           membership_id?: string | null
//           method?: Database["public"]["Enums"]["payment_method"]
//           receipt_url?: string | null
//           student_id?: string
//         }
//         Relationships: [
//           {
//             foreignKeyName: "payments_membership_id_fkey"
//             columns: ["membership_id"]
//             isOneToOne: false
//             referencedRelation: "memberships"
//             referencedColumns: ["id"]
//           },
//         ]
//       }
//       profiles: {
//         Row: {
//           avatar_url: string | null
//           created_at: string
//           full_name: string | null
//           id: string
//           phone: string | null
//           updated_at: string
//           user_id: string
//         }
//         Insert: {
//           avatar_url?: string | null
//           created_at?: string
//           full_name?: string | null
//           id?: string
//           phone?: string | null
//           updated_at?: string
//           user_id: string
//         }
//         Update: {
//           avatar_url?: string | null
//           created_at?: string
//           full_name?: string | null
//           id?: string
//           phone?: string | null
//           updated_at?: string
//           user_id?: string
//         }
//         Relationships: []
//       }
//       reports: {
//         Row: {
//           created_at: string
//           data: Json | null
//           generated_by: string | null
//           generation_date: string
//           id: string
//           type: Database["public"]["Enums"]["report_type"]
//         }
//         Insert: {
//           created_at?: string
//           data?: Json | null
//           generated_by?: string | null
//           generation_date?: string
//           id?: string
//           type: Database["public"]["Enums"]["report_type"]
//         }
//         Update: {
//           created_at?: string
//           data?: Json | null
//           generated_by?: string | null
//           generation_date?: string
//           id?: string
//           type?: Database["public"]["Enums"]["report_type"]
//         }
//         Relationships: []
//       }
//       student_profiles: {
//         Row: {
//           created_at: string
//           id: string
//           updated_at: string
//           user_id: string
//         }
//         Insert: {
//           created_at?: string
//           id?: string
//           updated_at?: string
//           user_id: string
//         }
//         Update: {
//           created_at?: string
//           id?: string
//           updated_at?: string
//           user_id?: string
//         }
//         Relationships: []
//       }
//       user_roles: {
//         Row: {
//           created_at: string
//           id: string
//           role: Database["public"]["Enums"]["app_role"]
//           user_id: string
//         }
//         Insert: {
//           created_at?: string
//           id?: string
//           role?: Database["public"]["Enums"]["app_role"]
//           user_id: string
//         }
//         Update: {
//           created_at?: string
//           id?: string
//           role?: Database["public"]["Enums"]["app_role"]
//           user_id?: string
//         }
//         Relationships: []
//       }
//       yoga_plans: {
//         Row: {
//           created_at: string
//           difficulty: Database["public"]["Enums"]["difficulty_level"]
//           duration: number
//           id: string
//           plan_details: string
//           poses: string[] | null
//           student_id: string
//           updated_at: string
//         }
//         Insert: {
//           created_at?: string
//           difficulty?: Database["public"]["Enums"]["difficulty_level"]
//           duration?: number
//           id?: string
//           plan_details: string
//           poses?: string[] | null
//           student_id: string
//           updated_at?: string
//         }
//         Update: {
//           created_at?: string
//           difficulty?: Database["public"]["Enums"]["difficulty_level"]
//           duration?: number
//           id?: string
//           plan_details?: string
//           poses?: string[] | null
//           student_id?: string
//           updated_at?: string
//         }
//         Relationships: []
//       }
//     }
//     Views: {
//       [_ in never]: never
//     }
//     Functions: {
//       get_user_role: {
//         Args: { _user_id: string }
//         Returns: Database["public"]["Enums"]["app_role"]
//       }
//       has_role: {
//         Args: {
//           _role: Database["public"]["Enums"]["app_role"]
//           _user_id: string
//         }
//         Returns: boolean
//       }
//     }
//     Enums: {
//       app_role: "admin" | "instructor" | "student"
//       booking_status: "confirmed" | "cancelled" | "completed" | "pending"
//       class_status: "scheduled" | "ongoing" | "completed" | "cancelled"
//       difficulty_level: "beginner" | "intermediate" | "advanced"
//       membership_type: "basic" | "premium" | "unlimited"
//       notification_status: "unread" | "read"
//       payment_method: "card" | "cash" | "bank_transfer" | "upi"
//       report_type: "financial" | "attendance" | "membership" | "general"
//     }
//     CompositeTypes: {
//       [_ in never]: never
//     }
//   }
// }

// type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

// type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

// export type Tables<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals
//   }
//     ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
//         DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
//     : never = never,
// > = DefaultSchemaTableNameOrOptions extends {
//   schema: keyof DatabaseWithoutInternals
// }
//   ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
//       DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
//       Row: infer R
//     }
//     ? R
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
//         DefaultSchema["Views"])
//     ? (DefaultSchema["Tables"] &
//         DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
//         Row: infer R
//       }
//       ? R
//       : never
//     : never

// export type TablesInsert<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof DefaultSchema["Tables"]
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
//     : never = never,
// > = DefaultSchemaTableNameOrOptions extends {
//   schema: keyof DatabaseWithoutInternals
// }
//   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
//       Insert: infer I
//     }
//     ? I
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
//     ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
//         Insert: infer I
//       }
//       ? I
//       : never
//     : never

// export type TablesUpdate<
//   DefaultSchemaTableNameOrOptions extends
//     | keyof DefaultSchema["Tables"]
//     | { schema: keyof DatabaseWithoutInternals },
//   TableName extends DefaultSchemaTableNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
//     : never = never,
// > = DefaultSchemaTableNameOrOptions extends {
//   schema: keyof DatabaseWithoutInternals
// }
//   ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
//       Update: infer U
//     }
//     ? U
//     : never
//   : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
//     ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
//         Update: infer U
//       }
//       ? U
//       : never
//     : never

// export type Enums<
//   DefaultSchemaEnumNameOrOptions extends
//     | keyof DefaultSchema["Enums"]
//     | { schema: keyof DatabaseWithoutInternals },
//   EnumName extends DefaultSchemaEnumNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals
//   }
//     ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
//     : never = never,
// > = DefaultSchemaEnumNameOrOptions extends {
//   schema: keyof DatabaseWithoutInternals
// }
//   ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
//   : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
//     ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
//     : never

// export type CompositeTypes<
//   PublicCompositeTypeNameOrOptions extends
//     | keyof DefaultSchema["CompositeTypes"]
//     | { schema: keyof DatabaseWithoutInternals },
//   CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
//     schema: keyof DatabaseWithoutInternals
//   }
//     ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
//     : never = never,
// > = PublicCompositeTypeNameOrOptions extends {
//   schema: keyof DatabaseWithoutInternals
// }
//   ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
//   : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
//     ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
//     : never

// export const Constants = {
//   public: {
//     Enums: {
//       app_role: ["admin", "instructor", "student"],
//       booking_status: ["confirmed", "cancelled", "completed", "pending"],
//       class_status: ["scheduled", "ongoing", "completed", "cancelled"],
//       difficulty_level: ["beginner", "intermediate", "advanced"],
//       membership_type: ["basic", "premium", "unlimited"],
//       notification_status: ["unread", "read"],
//       payment_method: ["card", "cash", "bank_transfer", "upi"],
//       report_type: ["financial", "attendance", "membership", "general"],
//     },
//   },
// } as const
