"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatsCard from "@/components/StatsCard";
import Charts from "@/components/Charts";
import CommitteeList from "@/components/CommitteeList";
import DonorTable from "@/components/DonorTable";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatsCard title="Total Fairs" value="12" />
              <StatsCard title="Total Guests" value="3,540" />
              <StatsCard title="Donations" value="₹5,20,000" />
              <StatsCard title="Current Event" value="Harvest Festival" />
            </div>

            <Charts />

            <div className="grid gap-5 lg:grid-cols-2">
              <CommitteeList />
              <DonorTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}