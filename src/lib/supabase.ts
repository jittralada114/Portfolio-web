import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined;

// ถ้ามีค่าใน .env.local ครบ ให้สร้างตัวเชื่อมต่อ Supabase (ถ้าไม่มีให้เป็น null จะได้ไม่ crash)
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
