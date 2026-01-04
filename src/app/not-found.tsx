import Image from "next/image";
import Link from "next/link";
import notFoundBulldog from "@/public/notFoundBulldog.svg";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center dark:bg-gray-900">
      <Image src={notFoundBulldog} alt="not found bulldog" height={124} width={124} />

      <h1 className="mb-2 text-6xl font-extrabold text-nu-blue dark:text-white">404</h1>
      <h2 className="mb-4 text-2xl font-bold text-gray-800 dark:text-gray-200">
        You're barking up the wrong tree!
      </h2>
      <p className="mb-8 max-w-md text-gray-600 dark:text-gray-400">
        The page you are looking for might have been removed, had its name changed, or is
        temporarily unavailable.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl bg-nu-blue px-6 py-3 font-bold text-white shadow-md transition bg-brand-primary hover:bg-brand-accent hover:text-brand-primary"
        >
          Return Home
        </Link>
        <Link
          href="/feed"
          className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-bold text-gray-700 transition hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
        >
          Browse Market
        </Link>
      </div>
    </div>
  );
}
