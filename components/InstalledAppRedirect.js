"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useIsInstalledPWA } from "@/lib/useIsInstalledPWA";

// Apps already on a home screen still open "/", so send them to the store.
export default function InstalledAppRedirect() {
  const installed = useIsInstalledPWA();
  const router = useRouter();

  useEffect(() => {
    if (installed) router.replace("/shop");
  }, [installed, router]);

  return null;
}
