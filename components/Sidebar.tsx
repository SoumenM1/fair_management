"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  CalendarDays,
  Store,
  Users,
  CreditCard,
  LogIn,
  LogOut,
  UserPlus,
  KeyRound,
} from "lucide-react";

import useAuth from "@/lib/useAuth";

export default function Sidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const { user, logout } = useAuth();

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed lg:static top-0 left-0 h-screen w-64 bg-blue-900 text-white p-5 flex flex-col justify-between transform transition-transform duration-300 z-50
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        <div>
          <h1 className="text-2xl font-bold mb-8">Gramseba</h1>

          <nav className="space-y-4">
            <Link href="/" className="flex items-center gap-3 hover:text-blue-300">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link href="/events" className="flex items-center gap-3 hover:text-blue-300">
              <CalendarDays size={18} />
              Fairs & Events
            </Link>

            <Link href="/stores" className="flex items-center gap-3 hover:text-blue-300">
              <Store size={18} />
              Stores
            </Link>

            <Link href="/donors" className="flex items-center gap-3 hover:text-blue-300">
              <Users size={18} />
              Guest Donors
            </Link>

            <Link
              href="/subscription"
              className="flex items-center gap-3 hover:text-blue-300"
            >
              <CreditCard size={18} />
              Subscriptions
            </Link>
          </nav>
        </div>

        {/* Auth Section */}
        <div className="space-y-3">
          {user ? (
            <button
              onClick={logout}
              className="w-full bg-red-500 p-2 rounded flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="w-full bg-blue-500 p-2 rounded flex items-center justify-center gap-2"
              >
                <LogIn size={18} />
                Login
              </Link>

              <Link
                href="/signup"
                className="w-full bg-green-500 p-2 rounded flex items-center justify-center gap-2"
              >
                <UserPlus size={18} />
                Sign Up
              </Link>

              <Link
                href="/forgot-password"
                className="w-full bg-yellow-500 p-2 rounded flex items-center justify-center gap-2"
              >
                <KeyRound size={18} />
                Forgot Password
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}