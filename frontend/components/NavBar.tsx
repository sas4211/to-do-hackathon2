"use client";

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function NavBar() {
  return (
    <nav className="bg-gradient-to-r from-red-700 to-red-600 px-6 py-3 flex justify-between items-center sticky top-0 z-40 shadow-lg shadow-red-900/20">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/30">
          <svg className="w-4.5 h-4.5 text-white" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-white tracking-tight">TaskFlow</span>
          <span className="hidden sm:inline text-xs text-red-200 font-medium">Plan Smarter, Do More</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="px-4 py-2 bg-white text-red-700 rounded-lg hover:bg-red-50 text-sm font-semibold transition-all duration-200 shadow-sm">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  );
}
