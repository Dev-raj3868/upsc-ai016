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
      doubt_conversations: {
        Row: {
          created_at: string
          id: string
          messages: Json
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          messages?: Json
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: Json
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      evaluations: {
        Row: {
          answer: string
          created_at: string
          detailed_feedback: string | null
          id: string
          question: string | null
          question_type: string
          score: number | null
          strengths: string[] | null
          suggestions: string[] | null
          upsc_relevance: string[] | null
          user_id: string
          weaknesses: string[] | null
          word_limit: number | null
        }
        Insert: {
          answer: string
          created_at?: string
          detailed_feedback?: string | null
          id?: string
          question?: string | null
          question_type: string
          score?: number | null
          strengths?: string[] | null
          suggestions?: string[] | null
          upsc_relevance?: string[] | null
          user_id: string
          weaknesses?: string[] | null
          word_limit?: number | null
        }
        Update: {
          answer?: string
          created_at?: string
          detailed_feedback?: string | null
          id?: string
          question?: string | null
          question_type?: string
          score?: number | null
          strengths?: string[] | null
          suggestions?: string[] | null
          upsc_relevance?: string[] | null
          user_id?: string
          weaknesses?: string[] | null
          word_limit?: number | null
        }
        Relationships: []
      }
      interview_sessions: {
        Row: {
          answer: string
          category: string
          created_at: string
          feedback: Json | null
          id: string
          question: string
          score: number | null
          user_id: string
        }
        Insert: {
          answer: string
          category?: string
          created_at?: string
          feedback?: Json | null
          id?: string
          question: string
          score?: number | null
          user_id: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          feedback?: Json | null
          id?: string
          question?: string
          score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      leaderboard_profiles: {
        Row: {
          display_name: string
          id: string
          mock_best_score: number
          mock_tests_taken: number
          opt_in: boolean
          study_streak: number
          total_evaluations: number
          updated_at: string
          user_id: string
        }
        Insert: {
          display_name?: string
          id?: string
          mock_best_score?: number
          mock_tests_taken?: number
          opt_in?: boolean
          study_streak?: number
          total_evaluations?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          display_name?: string
          id?: string
          mock_best_score?: number
          mock_tests_taken?: number
          opt_in?: boolean
          study_streak?: number
          total_evaluations?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mock_test_attempts: {
        Row: {
          answers: Json
          completed: boolean
          created_at: string
          id: string
          score: number | null
          test_id: string
          test_title: string
          time_taken_seconds: number | null
          total_questions: number
          user_id: string
        }
        Insert: {
          answers?: Json
          completed?: boolean
          created_at?: string
          id?: string
          score?: number | null
          test_id: string
          test_title: string
          time_taken_seconds?: number | null
          total_questions: number
          user_id: string
        }
        Update: {
          answers?: Json
          completed?: boolean
          created_at?: string
          id?: string
          score?: number | null
          test_id?: string
          test_title?: string
          time_taken_seconds?: number | null
          total_questions?: number
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      smart_study_analyses: {
        Row: {
          analysis: Json
          content_preview: string | null
          created_at: string
          difficulty_level: string | null
          id: string
          quiz_completed: boolean
          quiz_feedback: Json | null
          quiz_progress: Json
          tags: string[]
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          analysis?: Json
          content_preview?: string | null
          created_at?: string
          difficulty_level?: string | null
          id?: string
          quiz_completed?: boolean
          quiz_feedback?: Json | null
          quiz_progress?: Json
          tags?: string[]
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis?: Json
          content_preview?: string | null
          created_at?: string
          difficulty_level?: string | null
          id?: string
          quiz_completed?: boolean
          quiz_feedback?: Json | null
          quiz_progress?: Json
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      study_plans: {
        Row: {
          completed_indices: Json
          created_at: string
          id: string
          onboarding_snapshot: Json | null
          slots: Json
          tips: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_indices?: Json
          created_at?: string
          id?: string
          onboarding_snapshot?: Json | null
          slots?: Json
          tips?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_indices?: Json
          created_at?: string
          id?: string
          onboarding_snapshot?: Json | null
          slots?: Json
          tips?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_onboarding: {
        Row: {
          created_at: string
          daily_study_hours: number
          exam_stage: string
          id: string
          onboarding_completed: boolean
          subjects: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          daily_study_hours?: number
          exam_stage: string
          id?: string
          onboarding_completed?: boolean
          subjects?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_study_hours?: number
          exam_stage?: string
          id?: string
          onboarding_completed?: boolean
          subjects?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
