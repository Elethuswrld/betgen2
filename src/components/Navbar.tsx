'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Mindset', href: '/mindset' },
  { name: 'Settings', href: '/settings' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-900/50 backdrop-blur-md p-4 sticky top-0 z-50 mb-12 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3">
          <Image src="/BetGen_Icon.png" alt="BetGen Logo" width={48} height={48} />
          <span className="text-2xl font-bold text-white">BetGen</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-lg transition-colors hover:text-cyan-400 ${
                  isActive ? 'text-cyan-400 font-semibold' : 'text-gray-300'
                }`}>
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button - can be implemented later */}
        <div className="md:hidden">
          {/* A simple placeholder for a menu icon */}
           <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
        </div>
      </div>
    </nav>
  );
}
