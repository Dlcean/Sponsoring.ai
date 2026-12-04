/**
 * Types de la base. Régénérables avec :
 *   npx supabase gen types typescript --project-id <id> > src/lib/supabase/database.types.ts
 * (version écrite à la main, alignée sur supabase/migrations/0001_init.sql)
 */
import type { DossierData, DossierStatus, FileCategory, FileKind, GeneratedContent } from "@/lib/dossier/types";

export type Database = {
  public: {
    Tables: {
      dossiers: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          version: number;
          parent_id: string | null;
          status: DossierStatus;
          current_step: number;
          data: DossierData;
          generated: GeneratedContent | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          title?: string;
          version?: number;
          parent_id?: string | null;
          status?: DossierStatus;
          current_step?: number;
          data: DossierData;
          generated?: GeneratedContent | null;
        };
        Update: Partial<Database["public"]["Tables"]["dossiers"]["Insert"]>;
        Relationships: [];
      };
      dossier_files: {
        Row: {
          id: string;
          dossier_id: string;
          user_id: string;
          kind: FileKind;
          category: FileCategory;
          name: string;
          mime_type: string;
          size: number;
          storage_path: string;
          extracted_text: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          dossier_id: string;
          user_id?: string;
          kind: FileKind;
          category: FileCategory;
          name: string;
          mime_type: string;
          size: number;
          storage_path: string;
          extracted_text?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["dossier_files"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
