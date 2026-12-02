"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  History,
  LayoutDashboard,
  Menu,
  Plus,
  ScanSearch,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { useAudit } from "@/components/providers/AuditProvider";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/analysis", label: "New Analysis", icon: ScanSearch },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const { analyses } = useAudit();

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav aria-label="Main navigation" className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isNavActive(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-between rounded-md px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              active
                ? "bg-neutral-100 text-[#171717]"
                : "text-[#737373] hover:bg-neutral-50 hover:text-[#171717]"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Icon
                className={`h-4 w-4 ${
                  active ? "text-[#171717]" : "text-[#737373]"
                }`}
              />
              <span>{item.label}</span>
            </span>
            {item.href === "/history" && analyses.length > 0 && (
              <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[11px] text-[#737373]">
                {analyses.length}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E5E5E5] px-3 py-4">
      <div className="space-y-5">
        {/* Brand */}
        <div className="flex items-center justify-between px-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#171717]">
              UI Audit
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden rounded-md p-1.5 text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Primary New Analysis CTA */}
        <div className="px-1">
          <Link
            href="/analysis"
            onClick={() => setMobileMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Plus className="h-4 w-4" />
            <span>New Analysis</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <Suspense
          fallback={
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.href}
                  className="h-9 rounded-md bg-neutral-50 px-2.5 py-2"
                />
              ))}
            </div>
          }
        >
          <SidebarNav onNavigate={() => setMobileMenuOpen(false)} />
        </Suspense>
      </div>

      {/* Subtle Workspace Status Footer */}
      <div className="border-t border-[#E5E5E5] pt-3 px-2">
        <div className="flex items-center justify-between text-xs text-[#737373]">
          <span>Audit Engine</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#171717]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Ready
          </span>
        </div>
        <p className="mt-1 text-[11px] text-[#737373]">
          Interactive preview mode
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-[#171717]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-60 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-neutral-900/20"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 z-50">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E5E5E5] bg-white px-4 lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-md p-1.5 text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#171717] text-white">
                <Sparkles className="h-3 w-3" />
              </div>
              <span className="text-sm font-semibold text-[#171717]">
                UI Audit
              </span>
            </Link>
          </div>
          <Link
            href="/analysis"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            New
          </Link>
        </header>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
