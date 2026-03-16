"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.push("/");
  }, []);
  return <>{children}</>;
};

export default layout;
