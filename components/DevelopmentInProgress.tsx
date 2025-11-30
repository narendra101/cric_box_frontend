export default function DevelopmentInProgress() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center gap-8 px-6 py-16 text-center">
        {/* Icon/Illustration */}
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900">
            <svg
              className="h-12 w-12 text-zinc-600 dark:text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655-5.653a2.548 2.548 0 010-3.586L11.3 2.3a2.548 2.548 0 013.586 0l1.725 1.725a2.548 2.548 0 010 3.586l-4.655 5.653z"
              />
            </svg>
          </div>
          <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-foreground">
            <svg
              className="h-4 w-4 animate-spin text-background"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
            Development in Progress
          </h1>
          <p className="max-w-md text-lg leading-7 text-zinc-600 dark:text-zinc-400">
            We&apos;re working hard to bring you something amazing. Please check back soon!
          </p>
        </div>

        {/* Decorative elements */}
        <div className="mt-4 flex gap-2">
          <div className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700 animate-pulse" style={{ animationDelay: '0s' }} />
          <div className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700 animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700 animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </main>
    </div>
  );
}

