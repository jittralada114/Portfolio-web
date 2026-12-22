import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Check, Copy, FileCode } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import type { LabCodeFile } from "../../labs/registry";

export function CodeViewer({ files }: { files: LabCodeFile[] }) {
  const { theme } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeFile = files[selectedIndex];
  if (!activeFile) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden bg-bg">
      {/* แถบชื่อไฟล์ (ถ้ามีหลายไฟล์เช่น HTML + CSS จะกดสลับแท็บตรงนี้ได้เลย) */}
      <div className="flex items-center justify-between border-b border-border bg-surface/60 px-4 py-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {files.map((file, index) => (
            <button
              key={file.filename}
              onClick={() => setSelectedIndex(index)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                index === selectedIndex
                  ? "bg-primary/15 text-primary"
                  : "text-muted hover:text-text"
              }`}
            >
              <FileCode size={13} />
              <span>{file.filename}</span>
              <span className="rounded bg-bg/80 px-1.5 py-0.5 text-[10px] uppercase opacity-70">
                {file.language}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="ml-2 flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-primary"
        >
          {copied ? (
            <Check size={14} className="text-emerald-400" />
          ) : (
            <Copy size={14} />
          )}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* กล่องแสดงโค้ดพร้อมสีไฮไลต์ + เลขบรรทัด (เปลี่ยนธีมตาม Dark/Light Mode) */}
      <Highlight
        theme={theme === "dark" ? themes.nightOwl : themes.github}
        code={activeFile.code.trim()}
        language={activeFile.language}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} custom-scrollbar max-h-[500px] overflow-x-hidden overflow-y-auto whitespace-pre-wrap p-5 text-xs leading-6`}
            style={style}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="flex">
                <span className="w-8 shrink-0 select-none pr-3 text-right text-[11px] opacity-40">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
