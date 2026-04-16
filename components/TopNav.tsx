"use client";

import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/daily", label: "Daily" },
  { href: "/body", label: "Body" },
  { href: "/work", label: "Work" },
  { href: "/money", label: "Money" },
  { href: "/relationships", label: "Relationships" },
  { href: "/family", label: "Family" },
  { href: "/vision", label: "Vision" },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 mb-8">
      <div className="mx-auto max-w-7xl px-6 pt-4 md:px-10">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl">
          <div className="flex min-w-max gap-2 p-3">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-white text-black"
                      : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}