"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-neutral-950 text-neutral-100 text-center p-6">
      <h1 className="text-5xl font-bold mb-4">Legal Ease</h1>
      <p className="text-lg text-neutral-400 mb-8">
        Your AI-powered legal research assistant for Indian law
      </p>
      <Link
        href="/chat"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-xl transition-all"
      >
        Start Chat
      </Link>
    </main>
  );
}
