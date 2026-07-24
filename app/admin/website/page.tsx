"use client";

import WebsiteForm from "@/components/admin/WebsiteForm";

export default function WebsitePage() {
  return (
    <main>
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Website Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your website content from one place.
          </p>
        </div>

        <WebsiteForm />
      </div>
    </main>
  );
}