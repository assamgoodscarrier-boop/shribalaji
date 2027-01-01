"use client";

import Link from "next/link";

const NAVY = "#0B1F3A";
const ORANGE = "#DC2626";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="text-center">
          <img
            src="/brand/sbt-logo.png"
            alt="Shri Balaji Transport"
            className="mx-auto h-14 w-auto object-contain"
          />
          <h1 className="mt-3 text-xl font-bold" style={{ color: NAVY }}>
            Reset Your Password
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Self-service email OTP is not available in this deployment.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-relaxed text-amber-900">
          <p className="font-semibold">Contact Admin to reset password</p>
          <p className="mt-1">
            Please provide your login email and a new password to your administrator. They can
            reset it from the Admin User Management screen or create a new account for you.
          </p>
        </div>

        <Link
          href="/login"
          className="mt-5 flex w-full items-center justify-center rounded-xl px-5 text-sm font-semibold text-white"
          style={{ backgroundColor: ORANGE }}
        >
          Back to Login
        </Link>
      </div>
    </main>
  );
}
