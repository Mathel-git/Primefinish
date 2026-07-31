"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUploader({
  value,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] =
    useState(false);

  async function uploadFile(
    file: File
  ) {
    setUploading(true);

    const formData = new FormData();

    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        onChange(data.image);
      } else {
        alert(data.error);
      }
    } catch {
      alert("Upload failed.");
    }

    setUploading(false);
  }

 return (
  <div>
    {value && (
      <div className="mb-4">
        <Image
          src={value}
          alt="Preview"
          width={600}
          height={400}
          className="rounded-xl border object-cover w-full h-64"
        />
      </div>
    )}

    <div className="flex gap-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
      >
        {value ? "Replace Image" : "Upload Image"}
      </button>

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-lg"
        >


          Remove
        </button>
      )}
    </div>

    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      hidden
      onChange={(e) => {
        if (e.target.files?.length) {
          uploadFile(e.target.files[0]);
        }
      }}
    />


    {uploading && (
      <p className="mt-4 text-blue-600">
        Uploading image...
      </p>
    )}
  </div>
);
}