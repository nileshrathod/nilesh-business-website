import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#0F172A]/10 bg-white transition-colors duration-200 dark:border-white/10 dark:bg-[#1F282F]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:h-[76px] sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-offset-4"
          aria-label={`${siteConfig.brand.companyName} home`}
        >
          <BrandLogo size="header" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {siteConfig.navigation.links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 relative py-1 ${
                  isActive
                    ? 'text-[#059669] dark:text-[#22D3EE] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-gradient-to-r after:from-[#10B981] after:to-[#06B6D4]'
                    : 'text-[#0F172A]/75 hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F172A]/15 bg-[#F8FAFC] text-[#0F172A] transition-colors duration-150 hover:bg-slate-100 dark:border-white/15 dark:bg-[#141C23] dark:text-slate-200 dark:hover:bg-[#10171D] dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px] text-[#22D3EE]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <Link
            to={siteConfig.navigation.primaryCta.path}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-4 py-2 text-sm font-semibold text-[#07131A] transition-opacity duration-150 hover:opacity-90"
          >
            {siteConfig.navigation.primaryCta.label}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0F172A]/15 bg-white text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] lg:hidden dark:border-white/15 dark:bg-[#141C23] dark:text-white dark:hover:bg-[#10171D]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#0F172A]/10 bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden dark:border-white/10 dark:bg-[#161F26]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {siteConfig.navigation.links.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#10B981]/12 text-[#059669] dark:bg-[#06B6D4]/15 dark:text-[#22D3EE]'
                      : 'text-[#0F172A]/80 hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-slate-200 dark:hover:bg-[#1F282F] dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#0F172A]/10 pt-4 dark:border-white/10">
            <Link
              to={siteConfig.navigation.primaryCta.path}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#10B981] to-[#06B6D4] px-4 py-2.5 text-base font-semibold text-[#07131A] transition-opacity duration-150 hover:opacity-90"
            >
              {siteConfig.navigation.primaryCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
