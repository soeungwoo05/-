import React from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
  isAdminUnlocked: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenAdmin,
  isAdminUnlocked,
}) => {
  return (
    <footer className="bg-[#171513] text-[#EAE5DD] border-t border-[#2E2925]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#2E2925]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aistudio/______2d048c21.png"
                alt="LUNO 브랜드 로고"
                className="w-11 h-11 object-contain shrink-0"
              />
              <div className="font-display text-2xl tracking-[0.16em] text-[#FAF8F5]">
                LUNO
              </div>
            </div>
            <p className="text-sm text-[#B8B0A4] leading-relaxed max-w-md">
              전문적이면서도 따뜻한 시선으로 브랜드의 고유한 이야기를 발견하고, 오래 기억되는
              로고와 브랜드 아이덴티티를 설계합니다.
            </p>
            <p className="text-xs text-[#8C8378] pt-2">{STUDIO_INFO.location}</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#8C8378]">NAVIGATION</h3>
            <ul className="space-y-2.5 text-sm">
              {(['home', 'about', 'portfolio', 'service', 'contact'] as PageId[]).map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="text-[#EAE5DD] hover:text-[#D4B07A] transition-colors uppercase tracking-wider text-xs cursor-pointer"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#8C8378]">DIRECT CONTACT</h3>
            <div className="space-y-2 text-sm text-[#EAE5DD]">
              <p className="font-mono-tabular">{STUDIO_INFO.phone}</p>
              <p>{STUDIO_INFO.email}</p>
              <p className="text-xs text-[#8C8378]">{STUDIO_INFO.hours}</p>
            </div>
            <div className="pt-3 flex flex-wrap items-center gap-5 text-xs text-[#B8B0A4]">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1 hover:text-[#D4B07A] transition-colors cursor-pointer"
              >
                Instagram {STUDIO_INFO.instagram}
                <ArrowUpRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1 hover:text-[#D4B07A] transition-colors cursor-pointer"
              >
                Behance
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C8378]">
          <p>© {new Date().getFullYear()} LUNO. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-[#B8B0A4] hover:text-[#D4B07A] transition-colors py-1.5 px-3 border border-[#2E2925] hover:border-[#8C6239] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Lock size={12} />
            <span>{isAdminUnlocked ? 'Admin 포트폴리오 관리 (열기)' : 'Admin 관리자 메뉴'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
