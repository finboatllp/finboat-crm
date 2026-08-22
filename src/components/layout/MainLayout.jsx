import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import MobileSidebar from "../layout/MobileSidebar";

export default function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8F7]">

  <Sidebar />
  <MobileSidebar
    open={mobileMenuOpen}
    onClose={() => setMobileMenuOpen(false)}
  />

  <div className="min-w-0 md:ml-[260px]">

    <Topbar
      onMenuClick={() => setMobileMenuOpen(true)}
    />

    <main className="min-w-0 px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <Outlet />
      </div>
    </main>

  </div>

</div>
  );
}