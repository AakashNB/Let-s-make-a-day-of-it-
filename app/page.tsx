import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-800 font-sans">
      <main className="flex flex-col items-center gap-8 text-center px-4 w-full max-w-4xl">
        
        {/* Hero Section */}
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-zinc-300 sm:text-6xl">
            Let's Make a <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-500">Day of It!</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-500">
            Plan, organize, and share your perfect day out with friends and family. Seamlessly coordinate locations, times, and activities all in one place.
          </p>
        </div>

        {/* Call to Action Actions */}
        <div className="flex flex-col gap-4 sm:flex-row mt-8">
          <Link
            href="/login"
            className="group flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-8 text-base font-semibold text-zinc-100 transition-all duration-300 hover:from-violet-500 hover:to-fuchsia-500 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/40 active:scale-95 sm:w-auto"
          >
            Get Started
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

      </main>
    </div>
  );
}
