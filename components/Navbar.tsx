'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavItem } from '../types/auth';

export default function Navbar() {
  const pathname = usePathname();
  
  const navItems: NavItem[] = [
    { href: '/', label: 'Home' },
    { href: '/signin', label: 'Sign In' },
    { href: '/signup', label: 'Sign Up' },
  ];

  return (
    <nav className="bg-primary-600 text-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`py-3 px-4 font-medium transition-colors duration-200 ${
                pathname === item.href
                  ? 'text-blue-700'
                  : 'text-primary-100 hover:text-blue-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link className='py-3 px-4 font-medium transition-colors duration-200 text-white bg-blue-700 border-b-2 rounded-full border-white' href={'/dashboard'}>Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}