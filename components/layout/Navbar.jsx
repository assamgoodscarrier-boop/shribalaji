"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Bell,
  Search,
  Menu,
  ChevronDown,
  User,
} from "lucide-react";

function formatRole(role) {
  if (role === "customer") return "Customer";
  if (role === "admin") return "Administrator";
  return "User";
}

export default function Navbar({
  onMenuToggle,
  collapsed = false,
  userName: userNameProp,
  userRole: userRoleProp,
  userEmail: userEmailProp,
  profileHref = "/settings",
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const userName = userNameProp || session?.user?.name || "User";
  const userRole = userRoleProp || formatRole(session?.user?.role);
  const userEmail = userEmailProp || session?.user?.email || "";
  const [searchFocused, setSearchFocused] = useState(false);
  const [trackingQuery, setTrackingQuery] = useState("");
  const [trackingSuggestion, setTrackingSuggestion] = useState(null);
  const [trackingSearchState, setTrackingSearchState] = useState("idle");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const lrNumber = trackingQuery.trim();
    if (!lrNumber) {
      setTrackingSuggestion(null);
      setTrackingSearchState("idle");
      return undefined;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(async () => {
      setTrackingSearchState("loading");
      setTrackingSuggestion(null);

      try {
        const response = await fetch(`/api/track/${encodeURIComponent(lrNumber)}`, {
          cache: "no-store",
        });
        const result = await response.json();

        if (cancelled) return;
        if (response.status === 404) {
          setTrackingSearchState("not-found");
          return;
        }
        if (!response.ok || !result.lrNumber) {
          throw new Error(result.error || "Unable to search bookings.");
        }

        setTrackingSuggestion({
          lrNumber: result.lrNumber,
          origin: result.origin || "",
          destination: result.destination || "",
          status: result.status || "Booked",
        });
        setTrackingSearchState("found");
      } catch {
        if (!cancelled) setTrackingSearchState("error");
      }
    }, 275);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [trackingQuery]);

  const openLogoutModal = () => {
    setUserMenuOpen(false);
    setShowLogoutModal(true);
  };

  const openTracking = (lrNumber = trackingQuery) => {
    const value = lrNumber.trim();
    if (!value) return;
    setSearchFocused(false);
    router.push(`/track?lr=${encodeURIComponent(value)}`);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    signOut({ callbackUrl: "/login" });
  };

  return (
    <>
    <header className="agc-navbar sticky top-0 z-30 h-16 border-b border-[#E5E7EB] bg-white">
      <div className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        <button
          onClick={onMenuToggle}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#1F2937] hover:bg-[#F5F7FA]"
          aria-label={collapsed ? "Expand sidebar" : "Toggle menu"}
          aria-expanded={!collapsed}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden justify-center md:flex">
          <div
            className="relative w-full max-w-xl"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setSearchFocused(false);
              }
            }}
          >
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                openTracking();
              }}
              className={`flex items-center gap-2 rounded-xl border bg-[#F5F7FA] px-3 py-2 transition-all ${
                searchFocused
                  ? "w-full border-red-300 bg-white ring-2 ring-red-100"
                  : "w-full border-[#E5E7EB]"
              }`}
            >
              <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={trackingQuery}
                placeholder="Search LR / Track shipment..."
                onChange={(event) => setTrackingQuery(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                aria-label="Search LR number and track shipment"
                aria-autocomplete="list"
                aria-controls="navbar-lr-suggestions"
                aria-expanded={searchFocused && Boolean(trackingQuery.trim())}
                className="w-full min-w-0 bg-transparent text-sm text-[#1F2937] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#DC2626] px-2.5 py-1 text-xs font-bold text-white hover:bg-red-700"
              >
                Track
              </button>
            </form>

            {searchFocused && trackingQuery.trim() && trackingSearchState !== "idle" && (
              <div
                id="navbar-lr-suggestions"
                role="listbox"
                className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
              >
                {trackingSearchState === "loading" && (
                  <p className="px-4 py-3 text-sm text-slate-500">Looking up LR...</p>
                )}
                {trackingSearchState === "found" && trackingSuggestion && (
                  <button
                    type="button"
                    role="option"
                    aria-selected="false"
                    onClick={() => openTracking(trackingSuggestion.lrNumber)}
                    className="block w-full px-4 py-3 text-left hover:bg-slate-50"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-[#0B1F3A]">
                        LR {trackingSuggestion.lrNumber}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                        {trackingSuggestion.status}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-600">
                      {trackingSuggestion.origin || "Origin"}
                      {" → "}
                      {trackingSuggestion.destination || "Destination"}
                    </span>
                  </button>
                )}
                {trackingSearchState === "not-found" && (
                  <p className="px-4 py-3 text-sm text-slate-500">
                    No exact LR match. Press Enter to track anyway.
                  </p>
                )}
                {trackingSearchState === "error" && (
                  <p role="status" className="px-4 py-3 text-sm text-rose-600">
                    Could not search bookings. Press Enter to open tracking.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#1F2937] hover:bg-[#F5F7FA]"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#DC2626] ring-2 ring-white" />
          </button>

          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2 py-1.5 hover:bg-[#F5F7FA]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-semibold text-white">
                <User className="h-4 w-4" />
              </div>
              <div className="hidden flex-col items-start leading-tight sm:flex">
                <span className="text-xs font-semibold text-[#1F2937]">{userName}</span>
                <span className="text-[10px] text-slate-500">{userRole}</span>
              </div>
              <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
            </button>

            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-[#E5E7EB] bg-white py-1 shadow-card-lg">
                  <div className="border-b border-[#E5E7EB] px-4 py-3">
                    <p className="text-sm font-semibold text-[#1F2937]">{userName}</p>
                    <p className="text-xs text-slate-500">{userEmail || userRole}</p>
                  </div>
                  <div className="py-1">
                    <Link href={profileHref} className="block px-4 py-2 text-sm text-[#1F2937] hover:bg-[#F5F7FA]">Profile Settings</Link>
                    {profileHref === "/settings" && (
                      <a href="/settings" className="block px-4 py-2 text-sm text-[#1F2937] hover:bg-[#F5F7FA]">System Settings</a>
                    )}
                  </div>
                  <div className="border-t border-[#E5E7EB] py-1">
                    <button
                      type="button"
                      onClick={openLogoutModal}
                      className="block w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>

    {showLogoutModal && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setShowLogoutModal(false)}
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-modal-title"
          className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-card-lg"
        >
          <h2 id="logout-modal-title" className="text-lg font-bold text-[#0B1F3A]">
            Log out?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Are you sure you want to log out of SBT Manual ERP?
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowLogoutModal(false)}
              className="inline-flex h-[42px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmLogout}
              className="inline-flex h-[42px] items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white hover:bg-rose-700"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
