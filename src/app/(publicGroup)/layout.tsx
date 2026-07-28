import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import React from "react";

const PublicGroupLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();

  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">{children}</div>
    </div>
  );
};

export default PublicGroupLayout;
