import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'portfolio', label: 'PORTFOLIO' },
  { id: 'service', label: 'SERVICE' },
  { id: 'contact', label: 'CONTACT' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 font-display text-xl md:text-2xl font-semibold tracking-[0.16em] text-[#171513] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6239]"
        >
          <img
            src="/assets/aistudio/______2d048c21.png"
            alt="LUNO 로고"
            className="h-8 w-8 object-contain shrink-0"
          />
          <span>LUNO</span>
        </button>

        {/* Zone 2: concise single-line nav links + ADMIN */}
        <nav
          aria-label="주 메뉴"
          className="hidden md:flex items-center gap-7 text-xs font-medium tracking-[0.14em] text-[#5C564E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6239] ${
                  isActive ? 'text-[#171513] font-semibold' : 'hover:text-[#171513]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#8C6239]"
                  />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="relative py-2 text-[#8C6239] hover:text-[#171513] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6239]"
          >
            ADMIN
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6239]"
          >
            디자인 문의
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 text-[#171513] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E0D8] bg-[#FAF8F5] px-6 py-6">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left py-3 px-2 text-sm tracking-[0.12em] border-b border-[#EFECE6] cursor-pointer ${
                    isActive ? 'font-semibold text-[#8C6239]' : 'text-[#171513]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="flex-1 py-3 px-5 text-sm font-medium bg-[#171513] text-[#FAF8F5] text-center cursor-pointer"
              >
                디자인 문의하기
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="py-3 px-4 text-xs font-medium border border-[#D8D1C7] text-[#5C564E] cursor-pointer"
              >
                Admin
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
