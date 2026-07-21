import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg text-center">
        {/* 404 Number */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <span className="text-8xl font-bold text-muted md:text-9xl">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-24 w-24 rounded-full bg-primary/10 blur-2xl md:h-32 md:w-32" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        {/* Description */}
        <p className="mb-8 text-pretty leading-relaxed text-muted-foreground">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It
          might have been moved or deleted. Let&apos;s get you back on track.
        </p>

        {/* Suggestions */}
        <div className="mb-8 space-y-2 text-sm text-muted-foreground">
          <p>• Check the URL for typos</p>
          <p>• The page may have been archived</p>
          <p>• Try browsing from the homepage</p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="w-full sm:w-auto">
            <Button className="w-full gap-2 cursor-pointer" size="lg">
              <Home className="size-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/news" className="w-full sm:w-auto ">
            <Button
              variant="outline"
              className="w-full gap-2 cursor-pointer"
              size="lg"
            >
              Browse Blog
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>

        {/* Additional Help Text */}
        <p className="mt-12 text-xs text-muted-foreground">
          Still need help?{" "}
          <Link
            href="/"
            className="underline hover:text-foreground transition-colors"
          >
            Contact us
          </Link>
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 size-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-40 -bottom-40 size-80 rounded-full bg-primary/5 blur-3xl" />
      </div>
    </div>
  );
}
