'use client';

import Link from 'next/link';
import { useState } from 'react';
import BackpackIcon from './BackpackIcon';
import { buttonClassName } from './Button';
import { IconClose, IconMenu, IconPlus } from './icons';
import { logout } from '@/features/auth/actions/auth';
import { SearchInput } from '@/features/search/components/SearchInput';

interface NavbarProps {
  user?: {
    email?: string;
  } | null;
}

/** The app bar above the dashboard (Feature 041): the mark, search and the two actions. */
export function Navbar({ user }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ground border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-medium tracking-tight text-ink no-underline"
          >
            <span className="h-7 w-7 flex-none">
              <BackpackIcon aria-hidden="true" />
            </span>
            Job Backpack
          </Link>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <div className="w-64">
                  <SearchInput />
                </div>
                <Link href="/dashboard/jobs/new" className={buttonClassName({ size: 'sm' })}>
                  <IconPlus size={16} />
                  Add Job
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className={buttonClassName({ variant: 'secondary', size: 'sm' })}
                  >
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={buttonClassName({ variant: 'secondary', size: 'sm' })}
                >
                  Login
                </Link>
                <Link href="/signup" className={buttonClassName({ size: 'sm' })}>
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong text-ink"
            aria-expanded={mobileMenuOpen}
            aria-controls="app-menu"
            aria-label={mobileMenuOpen ? 'Close the menu' : 'Open the menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="app-menu" className="md:hidden py-4 border-t border-line">
            <div className="flex flex-col gap-4">
              {user && (
                <>
                  <div className="px-2">
                    <SearchInput />
                  </div>
                  <Link
                    href="/dashboard/jobs/new"
                    className={buttonClassName({ size: 'sm', fullWidth: true })}
                  >
                    <IconPlus size={16} />
                    Add Job
                  </Link>
                  <form action={logout}>
                    <button
                      type="submit"
                      className={buttonClassName({
                        variant: 'secondary',
                        size: 'sm',
                        fullWidth: true,
                      })}
                    >
                      Logout
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
