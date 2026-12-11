import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink px-6 text-center">
      <h1 className="font-display text-5xl text-paper">404</h1>
      <p className="text-sm text-ash">This page does not exist.</p>
      <Link
        href="/"
        className="text-sm text-lunar underline-offset-4 transition-opacity hover:opacity-80 hover:underline motion-reduce:transition-none"
      >
        Go home
      </Link>
    </main>
  );
}
