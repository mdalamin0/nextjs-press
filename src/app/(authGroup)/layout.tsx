import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import React from "react";

const AuthLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();
  return (
    <div>
      <Navbar user={user}></Navbar>
      <div className="max-w-7xl mx-auto px-4 md:px-0">{children}</div>
    </div>
  );
};

export default AuthLayout;
