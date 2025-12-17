import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50/90">
      <div className="jk-container py-6 sm:py-8 text-xs sm:text-sm text-slate-600">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr),minmax(0,1fr)] items-start">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0">
              <Image
                src="/jkusalogo.jpg"
                alt="JKUSA logo"
                fill
                sizes="40px"
                className="object-contain rounded-full"
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-slate-800 font-semibold text-sm sm:text-base">
                FindMyID – JKUSA Lost &amp; Found Platform
              </p>
              <p className="text-[11px] sm:text-xs leading-relaxed">
                FindMyID is a JKUSA-implemented system operating within Jomo
                Kenyatta University of Agriculture and Technology (JKUAT),
                providing a central, accountable process for registering and
                recovering lost items.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Quick links
            </h3>
            <div className="mt-1 grid grid-cols-2 gap-1.5 text-[11px] sm:text-xs">
              <Link href="/" className="hover:text-sky-800">
                Home
              </Link>
              <Link href="/search" className="hover:text-sky-800">
                Search items
              </Link>
              <Link href="/about" className="hover:text-sky-800">
                About FindMyID
              </Link>
              <Link href="/contact" className="hover:text-sky-800">
                Office &amp; contact
              </Link>
              <Link href="/admin" className="hover:text-sky-800">
                Admin portal
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              JKUSA &amp; JKUAT
            </h3>
            <div className="mt-1 space-y-1.5 text-[11px] sm:text-xs">
              <p>
                Operated by JKUSA within JKUAT Main Campus (Juja), in
                coordination with relevant university offices.
              </p>
              <div className="flex flex-col gap-1">
                <Link
                  href="https://www.jkuat.ac.ke/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-800"
                >
                  JKUAT Website
                </Link>
                <Link
                  href="https://jkusaonline.co.ke/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-800"
                >
                  JKUSA Online
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[10px] sm:text-[11px] text-slate-500">
          <p>
            &copy; {currentYear} JKUSA &amp; JKUAT. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-100">
              Central Lost &amp; Found – Pilot Platform
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
