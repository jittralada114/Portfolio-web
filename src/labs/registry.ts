import { lazy } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import glassLoginCode from './glass-login/GlassLoginDemo.tsx?raw'

// จับคู่ slug ของลูกเล่น -> Component ที่จะโหลดมาแสดง (ใช้ lazy เพื่อให้หน้าแรกโหลดเร็ว)
export const labComponentRegistry: Record<
  string,
  LazyExoticComponent<ComponentType>
> = { "glass-login": lazy(() => import("./glass-login/GlassLoginDemo")) };

export const labCodeRegistry: Record<string, string> = {
    'glass-login': glassLoginCode,
}