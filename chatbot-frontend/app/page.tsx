"use client";

import { useAuth, SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { ChatInterface } from "@/components/ChatInterface";

const TODO_APP_URL = process.env.NEXT_PUBLIC_TODO_APP_URL || "http://localhost:3000";

export default function Home() {
  const { userId } = useAuth();

  return (
    <>
      <main className="min-h-screen">
        <SignedOut>
          <div className="hero-bg min-h-[75vh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            {/* Background decorative circles */}
            <div className="absolute top-10 right-16 w-72 h-72 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-full shadow-md shadow-red-200 mb-8">
              <span className="w-2 h-2 bg-orange-300 rounded-full animate-pulse" />
              Powered by AI · Real-time task management
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
              Chat your way<br />
              <span className="gradient-text">to done.</span>
            </h1>

            <p className="text-lg text-gray-600 mb-2 max-w-sm leading-relaxed">
              Chat naturally to create, update, and organize your tasks.
            </p>
            <p className="text-sm text-gray-400 mb-10">
              Just say what you need — your AI handles the rest.
            </p>

            <SignInButton mode="modal">
              <button className="cta-btn px-10 py-3.5 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-2xl text-base font-bold shadow-xl shadow-red-300 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-300">
                Start Chatting →
              </button>
            </SignInButton>

            {/* Example prompts */}
            <div className="mt-12 flex flex-wrap gap-2 justify-center max-w-lg">
              {[
                "Add a task to buy groceries",
                "Show my pending tasks",
                "Mark the meeting task done",
                "Delete completed tasks",
              ].map((prompt) => (
                <span
                  key={prompt}
                  className="px-3 py-1.5 bg-white border border-red-200 text-gray-600 text-xs rounded-full shadow-sm hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200 cursor-default"
                >
                  &quot;{prompt}&quot;
                </span>
              ))}
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="max-w-4xl mx-auto py-8 px-4">
            {/* Page header with accent bar */}
            <header className="mb-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-2">
                <div className="w-8 h-1 bg-gradient-to-r from-red-600 to-transparent rounded-full" />
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  AI <span className="gradient-text">Chat Assistant</span>
                </h1>
                <div className="w-8 h-1 bg-gradient-to-l from-orange-500 to-transparent rounded-full" />
              </div>
              <p className="text-gray-500 text-sm">
                Chat naturally to manage your tasks — just say what you need.
              </p>
            </header>

            <ChatInterface userId={userId || ""} />

            <footer className="mt-6 text-center">
              <p className="text-xs text-gray-400">
                Try: &quot;Add a task to buy groceries&quot; · &quot;Show my pending tasks&quot; · &quot;Mark task 1 complete&quot;
              </p>
            </footer>
          </div>
        </SignedIn>
      </main>

      {/* Floating Back-to-Tasks Button */}
      <a
        href={TODO_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
        title="Open Task Manager"
      >
        <div className="fab-btn relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-600 to-orange-500 text-white rounded-full shadow-xl shadow-red-300 cursor-pointer transition-transform duration-300 hover:scale-110">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <span className="absolute right-full mr-3 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Task Manager
            <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900" />
          </span>
        </div>
      </a>
    </>
  );
}
