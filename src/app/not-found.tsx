import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70dvh] items-center justify-center bg-[#FAF8F5] px-4 py-16 text-[#23150F]">
      <div className="w-full max-w-lg rounded-[4px] border border-[#C8A25A]/55 bg-[#FFFFFF] p-8 text-center shadow-sm">
        <p className="font-display text-6xl font-bold text-[#6E1D1B]">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold">
          <span lang="en">Page not found</span>
          <span className="block text-base font-medium text-[#55443B]" lang="hi">
            पेज उपलब्ध नहीं है
          </span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#55443B]" lang="en">
          The page may have moved or the link may be incorrect.
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[#55443B]" lang="hi">
          यह पेज स्थानांतरित हो सकता है या लिंक गलत हो सकता है।
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-[4px] bg-[#6E1D1B] px-5 text-sm font-bold text-[#FAF8F5] hover:bg-[#7A1F1D]"
          >
            <span lang="en">Back to home</span>
            <span className="ml-1" lang="hi">होम पर जाएं</span>
          </Link>
          <Link
            href="/shop/all"
            className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-[#C8A25A] px-5 text-sm font-bold text-[#23150F] hover:bg-[#FAF8F5]"
          >
            <span lang="en">Shop remedies</span>
            <span className="ml-1" lang="hi">उपाय देखें</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
