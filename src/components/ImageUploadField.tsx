"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  presets?: Array<{ label: string; value: string }>;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  presets = [],
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error ?? "Gagal mengunggah gambar.");
      } else {
        onChange(data.url);
      }
    } catch {
      setError("Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-700">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "Mengunggah..." : "Upload Gambar"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {presets.length > 0 && (
          <select
            value={presets.some((p) => p.value === value) ? value : ""}
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700"
          >
            <option value="">-- Pilih Ilustrasi Bawaan --</option>
            {presets.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        )}
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/... atau /uploads/..."
        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-700"
      />

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
