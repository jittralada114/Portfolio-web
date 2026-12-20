import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext.tsx";
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* เปิดระบบเปลี่ยนหน้า URL (/home, /about) */}
    <BrowserRouter>
      {/* เปิดระบบเปลี่ยนธีม (dark / light) */}
      <ThemeProvider>
        {/* เปิดระบบเปลี่ยนภาษา (th / en) */}
        <LanguageProvider>
            {/* ทุกหน้าใน App จะเรียกใช้ Router, useTheme(), useLanguage()ได้หมด */}
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
