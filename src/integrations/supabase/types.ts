export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      contracts: {
        Row: {
          additional_terms: string | null
          cleaning_fee: number
          contract_number: string
          created_at: string
          deposit_amount: number
          id: string
          inquiry_id: string
          notes: string | null
          sent_at: string | null
          signed_at: string | null
          status: string
          venue_fee: number
        }
        Insert: {
          additional_terms?: string | null
          cleaning_fee?: number
          contract_number: string
          created_at?: string
          deposit_amount?: number
          id?: string
          inquiry_id: string
          notes?: string | null
          sent_at?: string | null
          signed_at?: string | null
          status?: string
          venue_fee?: number
        }
        Update: {
          additional_terms?: string | null
          cleaning_fee?: number
          contract_number?: string
          created_at?: string
          deposit_amount?: number
          id?: string
          inquiry_id?: string
          notes?: string | null
          sent_at?: string | null
          signed_at?: string | null
          status?: string
          venue_fee?: number
        }
        Relationships: [
          {
            foreignKeyName: "contracts_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          audience: string
          body: string | null
          click_count: number
          created_at: string
          id: string
          name: string
          open_count: number
          recipient_count: number
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string
        }
        Insert: {
          audience?: string
          body?: string | null
          click_count?: number
          created_at?: string
          id?: string
          name: string
          open_count?: number
          recipient_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject: string
        }
        Update: {
          audience?: string
          body?: string | null
          click_count?: number
          created_at?: string
          id?: string
          name?: string
          open_count?: number
          recipient_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
        }
        Relationships: []
      }
      event_tasks: {
        Row: {
          created_at: string
          description: string | null
          id: string
          inquiry_id: string
          is_completed: boolean
          task_order: number
          task_time: string | null
          title: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          inquiry_id: string
          is_completed?: boolean
          task_order?: number
          task_time?: string | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          inquiry_id?: string
          is_completed?: boolean
          task_order?: number
          task_time?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_tasks_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      inquiries: {
        Row: {
          created_at: string
          email: string
          end_time: string | null
          event_date: string | null
          event_type: string | null
          guest_count: string | null
          id: string
          inquiry_type: Database["public"]["Enums"]["inquiry_type"]
          internal_notes: string | null
          lead_source: string | null
          name: string
          notes: string | null
          phone: string
          setup_style: string | null
          start_time: string | null
          status: Database["public"]["Enums"]["inquiry_status"]
          tour_date: string | null
          tour_time: string | null
        }
        Insert: {
          created_at?: string
          email: string
          end_time?: string | null
          event_date?: string | null
          event_type?: string | null
          guest_count?: string | null
          id?: string
          inquiry_type: Database["public"]["Enums"]["inquiry_type"]
          internal_notes?: string | null
          lead_source?: string | null
          name: string
          notes?: string | null
          phone: string
          setup_style?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          tour_date?: string | null
          tour_time?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          end_time?: string | null
          event_date?: string | null
          event_type?: string | null
          guest_count?: string | null
          id?: string
          inquiry_type?: Database["public"]["Enums"]["inquiry_type"]
          internal_notes?: string | null
          lead_source?: string | null
          name?: string
          notes?: string | null
          phone?: string
          setup_style?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["inquiry_status"]
          tour_date?: string | null
          tour_time?: string | null
        }
        Relationships: []
      }
      lead_sources: {
        Row: {
          category: string
          conversion_count: number
          created_at: string
          id: string
          inquiry_count: number
          is_active: boolean
          name: string
          notes: string | null
        }
        Insert: {
          category?: string
          conversion_count?: number
          created_at?: string
          id?: string
          inquiry_count?: number
          is_active?: boolean
          name: string
          notes?: string | null
        }
        Update: {
          category?: string
          conversion_count?: number
          created_at?: string
          id?: string
          inquiry_count?: number
          is_active?: boolean
          name?: string
          notes?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          inquiry_id: string | null
          is_read: boolean
          sender_email: string | null
          sender_name: string
          sender_type: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          is_read?: boolean
          sender_email?: string | null
          sender_name: string
          sender_type?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          is_read?: boolean
          sender_email?: string | null
          sender_name?: string
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      package_addons: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          price: number
          price_type: string
          sort_order: number
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number
          price_type?: string
          sort_order?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          price_type?: string
          sort_order?: number
        }
        Relationships: []
      }
      page_content: {
        Row: {
          content: string
          id: string
          slug: string
          title: string
          updated_at: string | null
        }
        Insert: {
          content: string
          id?: string
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          id?: string
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          client_email: string
          client_name: string
          created_at: string
          id: string
          inquiry_id: string | null
          notes: string | null
          payment_date: string
          payment_method: string | null
          payment_type: string
        }
        Insert: {
          amount?: number
          client_email: string
          client_name: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          payment_type?: string
        }
        Update: {
          amount?: number
          client_email?: string
          client_name?: string
          created_at?: string
          id?: string
          inquiry_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          payment_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          created_at: string
          day_type: string
          hourly_rate: number
          id: string
          is_active: boolean
          max_hours: number | null
          name: string
          notes: string | null
          sort_order: number
        }
        Insert: {
          created_at?: string
          day_type?: string
          hourly_rate?: number
          id?: string
          is_active?: boolean
          max_hours?: number | null
          name: string
          notes?: string | null
          sort_order?: number
        }
        Update: {
          created_at?: string
          day_type?: string
          hourly_rate?: number
          id?: string
          is_active?: boolean
          max_hours?: number | null
          name?: string
          notes?: string | null
          sort_order?: number
        }
        Relationships: []
      }
      promotions: {
        Row: {
          applicable_to: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number
          end_date: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          name: string
          promo_code: string | null
          start_date: string | null
          usage_count: number
        }
        Insert: {
          applicable_to?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          end_date?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          name: string
          promo_code?: string | null
          start_date?: string | null
          usage_count?: number
        }
        Update: {
          applicable_to?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          end_date?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          name?: string
          promo_code?: string | null
          start_date?: string | null
          usage_count?: number
        }
        Relationships: []
      }
      setup_tasks: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          due_time: string | null
          id: string
          inquiry_id: string
          is_completed: boolean
          notes: string | null
          title: string
        }
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          due_time?: string | null
          id?: string
          inquiry_id: string
          is_completed?: boolean
          notes?: string | null
          title: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          due_time?: string | null
          id?: string
          inquiry_id?: string
          is_completed?: boolean
          notes?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "setup_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "staff_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "setup_tasks_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_assignments: {
        Row: {
          created_at: string
          id: string
          inquiry_id: string
          notes: string | null
          role: string
          staff_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          inquiry_id: string
          notes?: string | null
          role?: string
          staff_id: string
        }
        Update: {
          created_at?: string
          id?: string
          inquiry_id?: string
          notes?: string | null
          role?: string
          staff_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_assignments_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_assignments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff_members"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_members: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          phone: string | null
          role: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          phone?: string | null
          role?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          phone?: string | null
          role?: string
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      venue_packages: {
        Row: {
          base_price: number
          created_at: string
          description: string | null
          duration_hours: number
          id: string
          included_services: string[] | null
          is_active: boolean
          max_guests: number | null
          name: string
          sort_order: number
        }
        Insert: {
          base_price?: number
          created_at?: string
          description?: string | null
          duration_hours?: number
          id?: string
          included_services?: string[] | null
          is_active?: boolean
          max_guests?: number | null
          name: string
          sort_order?: number
        }
        Update: {
          base_price?: number
          created_at?: string
          description?: string | null
          duration_hours?: number
          id?: string
          included_services?: string[] | null
          is_active?: boolean
          max_guests?: number | null
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      venue_settings: {
        Row: {
          accepted_methods: string[]
          address_line1: string
          address_line2: string | null
          advance_booking_days: number
          blackout_dates: string[]
          cancellation_hours: number
          city: string
          cleaning_fee: number
          closed_days: number[]
          closing_time: string
          deposit_amount: number
          deposit_refundable: boolean
          email: string
          id: string
          max_advance_months: number
          max_booking_hours: number
          min_booking_hours: number
          opening_time: string
          payment_notes: string | null
          phone: string
          reschedule_notice_days: number
          state: string
          timezone: string
          updated_at: string
          venue_name: string
          website: string | null
          zip: string
        }
        Insert: {
          accepted_methods?: string[]
          address_line1?: string
          address_line2?: string | null
          advance_booking_days?: number
          blackout_dates?: string[]
          cancellation_hours?: number
          city?: string
          cleaning_fee?: number
          closed_days?: number[]
          closing_time?: string
          deposit_amount?: number
          deposit_refundable?: boolean
          email?: string
          id?: string
          max_advance_months?: number
          max_booking_hours?: number
          min_booking_hours?: number
          opening_time?: string
          payment_notes?: string | null
          phone?: string
          reschedule_notice_days?: number
          state?: string
          timezone?: string
          updated_at?: string
          venue_name?: string
          website?: string | null
          zip?: string
        }
        Update: {
          accepted_methods?: string[]
          address_line1?: string
          address_line2?: string | null
          advance_booking_days?: number
          blackout_dates?: string[]
          cancellation_hours?: number
          city?: string
          cleaning_fee?: number
          closed_days?: number[]
          closing_time?: string
          deposit_amount?: number
          deposit_refundable?: boolean
          email?: string
          id?: string
          max_advance_months?: number
          max_booking_hours?: number
          min_booking_hours?: number
          opening_time?: string
          payment_notes?: string | null
          phone?: string
          reschedule_notice_days?: number
          state?: string
          timezone?: string
          updated_at?: string
          venue_name?: string
          website?: string | null
          zip?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      inquiry_status:
        | "new"
        | "contacted"
        | "scheduled"
        | "quoted"
        | "booked"
        | "closed"
      inquiry_type: "tour" | "quote"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      inquiry_status: [
        "new",
        "contacted",
        "scheduled",
        "quoted",
        "booked",
        "closed",
      ],
      inquiry_type: ["tour", "quote"],
    },
  },
} as const
