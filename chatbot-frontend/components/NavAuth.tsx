"use client";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

export function NavAuth() {
  return (
    <div>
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
  );
}
