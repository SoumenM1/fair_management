"use client";

import { Menu } from "lucide-react";

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <div className="bg-white p-4 shadow flex items-center justify-between">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu size={24} />
        </button>

        <h2 className="text-lg font-semibold">
          Ramnagar Village Fair Committee
        </h2>
      </div>

      {/* Right */}
      <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded">
        Active Plan
      </span>
    </div>
  );
}