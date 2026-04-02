'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase/client';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-[#02074C]">
            AlloHub
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/store" className="text-gray-700 hover:text-[#02074C]">
              Store
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-[#02074C]">
                Categories
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#02074C]">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#02074C]">
                Contact
              </Link>
            
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                      <Button variant="outline" size="sm">
                        Dashboard
                      </Button>
                    </Link>
                    <Button onClick={handleLogout} size="sm">
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link href="/login">
                      <Button variant="outline" size="sm">
                        Login
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button size="sm">Sign Up</Button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-[#02074C]"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-3">
              <Link 
                href="/store" 
                className="text-gray-700 hover:text-[#02074C] px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Store
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-[#02074C]">
                Categories
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#02074C]">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#02074C]">
                Contact
              </Link>
              
              {!loading && (
                <>
                  {user ? (
                    <>
                      <Link 
                        href="/dashboard" 
                        className="text-gray-700 hover:text-[#02074C] px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="text-left text-gray-700 hover:text-[#02074C] px-2 py-1"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link 
                        href="/login" 
                        className="text-gray-700 hover:text-[#02074C] px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Login
                      </Link>
                      <Link 
                        href="/register" 
                        className="text-gray-700 hover:text-[#02074C] px-2 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}