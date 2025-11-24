'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Mindset', href: '/mindset' },
  { name: 'Performance', href: '/performance' },
  { name: 'Settings', href: '/settings' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="p-4 sticky top-0 z-50 mb-12 bg-[var(--card)] border-b border-gray-700/50">
      <div className="container mx-auto flex justify-between items-center">

        <Link href="/" className="flex items-center space-x-3">
          <Image src="/BetGen_Icon.png" alt="BetGen Logo" width={40} height={40} />
          <span className="text-xl font-bold">BetGen</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-lg transition ${
                  isActive ? 'text-cyan-400 font-semibold' : 'text-gray-400 hover:text-cyan-400'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="px-3 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 hover:bg-gray-700 transition"
        >
          {theme === "light" ? "☾ Dark" : "☀ Light"}
        </button>
      </div>
    </nav>
  );
}
