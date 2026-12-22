import { lazy } from "react";
import type { ComponentType, LazyExoticComponent } from "react";
import glassLoginCode from "./glass-login/GlassLoginDemo.tsx?raw";
import glassIconsCode from "./glass-icons/GlassIconsDemo.tsx?raw";

// จับคู่ slug ของลูกเล่น -> Component ที่จะโหลดมาแสดง (ใช้ lazy เพื่อให้หน้าแรกโหลดเร็ว)
export const labComponentRegistry: Record<
  string,
  LazyExoticComponent<ComponentType>
> = {
  "glass-login": lazy(() => import("./glass-login/GlassLoginDemo")),
  "glass-icons": lazy(() => import("./glass-icons/GlassIconsDemo")),
};

export interface LabCodeFile {
  filename: string;
  language: string;
  code: string;
}
export const labCodeRegistry: Record<string, LabCodeFile[]> = {
  "glass-login": [
    {
      filename: "GlassLoginDemo.tsx",
      language: "tsx",
      code: glassLoginCode,
    },
  ],
  "glass-icons": [
    {
      filename: "GlassIconsDemo.tsx",
      language: "tsx",
      code: glassIconsCode,
    },
  ],
};
