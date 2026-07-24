"use client";

import { Mail, MapPin, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full bg-[#26a5e4e2] text-white text-xs md:text-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-2 flex flex-col md:flex-row justify-between gap-2">

        {/* LEFT INFO */}
        <div className="flex flex-wrap gap-4 items-center text-white/70">
          <div className="flex items-center gap-2">
            <Phone size={14} /> 07081758365
          </div>

          <div className="flex items-center gap-2">
            <Mail size={14} /> primefinishservices@gmail.com
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={14} /> Abuja, Nigeria
          </div>
        </div>

        {/* RIGHT SOCIAL */}
        <div className="flex gap-4 text-white/70">
          <a href="#" className="hover:text-[#00A3E0] transition">Facebook</a>
          <a href="#" className="hover:text-[#00A3E0] transition">Instagram</a>
          <a href="#" className="hover:text-[#28A745] transition">TikTok</a>
        </div>

      </div>
    </div>
  );
}