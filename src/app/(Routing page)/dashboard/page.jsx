// ...existing code...
"use client";

import DasboardContent from "@/app/Components/DasboardContent";
import DashboardSidebar from "@/app/Components/DashboardSidedbar";
import React from "react";

export default function Dashboard() {

  return (
    <div className="min-h-screen bg-base-200">
     
      <div className="flex gap-4">

        <DasboardContent />
      </div>

    </div>
  );
}
// ...existing code...