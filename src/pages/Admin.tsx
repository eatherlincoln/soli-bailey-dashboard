import React from "react";

import AdminGate from "@/components/admin/AdminGate";
import AdminLayout from "@/components/admin/AdminLayout";

import AudienceGlobalEditor from "@/components/admin/AudienceGlobalEditor";
import StatsForm from "@/components/admin/StatsForm";
import BrandAssets from "@/components/admin/BrandAssets";
import AdminTopPosts from "@/components/admin/AdminTopPosts";

function Admin() {
  return (
    <AdminGate>
      <AdminLayout title="Admin Dashboard">
        <div className="space-y-8">
          <AudienceGlobalEditor />
          <StatsForm />
          <BrandAssets />
          <div className="space-y-8">
            <AdminTopPosts platform="instagram" />
            <AdminTopPosts platform="youtube" />
            <AdminTopPosts platform="tiktok" />
          </div>
        </div>
      </AdminLayout>
    </AdminGate>
  );
}

export default Admin;
