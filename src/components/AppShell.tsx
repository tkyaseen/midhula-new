"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { CartDrawer } from "./CartDrawer";
import { CartToast } from "./CartToast";
import { MobileQuickBar } from "./MobileQuickBar";
import { QuickViewModal } from "./QuickViewModal";
import { SiteFooter } from "./SiteFooter";
import { SiteNavbar } from "./SiteNavbar";
import { StoreProvider } from "./StoreProvider";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[5px] focus:bg-[#f2f0f1] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0a090a]"
        >
          Skip to content
        </a>
        <SiteNavbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CartDrawer />
        <QuickViewModal />
        <CartToast />
        <MobileQuickBar />
      </StoreProvider>
    </MotionConfig>
  );
}
