

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/projects", label: "Projects" },
  { href: "/tasks", label: "Tasks" },
  { href: "/team-members", label: "Team Members" },
  { href: "/meetings", label: "Meetings" },
  { href: "/contacts", label: "Contacts" },
  { href: "/support", label: "Support" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Remote Team Workspace
        </Link>

        <nav className="flex gap-6">
          {links.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? "font-semibold text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}