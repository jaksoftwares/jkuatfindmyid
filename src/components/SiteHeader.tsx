import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search Items" },
  { href: "/about", label: "About FindMyID" },
  { href: "/contact", label: "Office & Contact" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="jk-container flex items-center justify-between py-3 sm:py-4 gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 sm:h-11 sm:w-11">
            <Image
              src="/jkuatlogo1.png"
              alt="JKUAT logo"
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-[0.18em]">
              Jomo Kenyatta University
            </span>
            <span className="text-sm sm:text-base font-semibold text-slate-900">
              FindMyID – Central Lost &amp; Found
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-sky-800 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
