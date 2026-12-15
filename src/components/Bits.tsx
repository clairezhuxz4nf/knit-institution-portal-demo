import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { REVIEW_LABELS, THEME_COLORS } from "../data/format";
import type { ReviewStatus, Theme } from "../data/types";

export function ThemeTag({ theme }: { theme: Theme }) {
  return (
    <span className="tag">
      <span className="dot" style={{ background: THEME_COLORS[theme] }} />
      {theme}
    </span>
  );
}

export function ReviewBadge({ review }: { review: ReviewStatus }) {
  return <span className={`status ${review}`}>{REVIEW_LABELS[review]}</span>;
}

/** Vertical bars with a label under each; the last bar is highlighted. */
export function Bars({ data }: { data: Array<{ label: string; value: number }> }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="bars" role="img" aria-label={data.map((d) => `${d.label}: ${d.value}`).join(", ")}>
      {data.map((d, index) => (
        <div className="bar" key={d.label}>
          <span className="num">{d.value || ""}</span>
          <div className={`fill${index === data.length - 1 ? " current" : ""}`} style={{ height: `${(d.value / max) * 100}%` }} />
          <span className="lbl">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Horizontal bars, one row per item. */
export function HBars({ data }: { data: Array<{ label: string; value: number; color?: string }> }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div>
      {data.map((d) => (
        <div className="hbar" key={d.label}>
          <span>{d.label}</span>
          <div className="track">
            <div style={{ width: `${(d.value / max) * 100}%`, background: d.color ?? "var(--rose)" }} />
          </div>
          <span className="n">{d.value}</span>
        </div>
      ))}
    </div>
  );
}

/** A QR code for `value`, drawn in the browser. */
export function QR({ value, className = "qr" }: { value: string; className?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(value, { margin: 1, width: 440, color: { dark: "#4A3B32", light: "#FFFFFF" } })
      .then((url) => { if (!cancelled) setSrc(url); })
      .catch(() => { if (!cancelled) setSrc(null); });
    return () => { cancelled = true; };
  }, [value]);
  return src ? <img className={className} src={src} alt={`QR code for ${value}`} /> : <div className={className} />;
}

/** Downloads rows as a CSV file. */
export function downloadCSV(fileName: string, header: string[], rows: string[][]) {
  const escape = (value: string) => (/[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);
  const csv = [header, ...rows].map((row) => row.map(escape).join(",")).join("\n");
  // A byte-order mark so Excel opens Chinese text correctly.
  const blob = new Blob(["﻿", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
