import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/studioData';

interface ServicePageProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

const SERVICE_FAQS = [
  {
    q: '로고 시안이 마음에 들지 않으면 어떻게 되나요?',
    a: '첫 미팅에서 도출한 방향성을 바탕으로 서로 다른 결을 가진 3가지 시안을 제안드리며, 선택된 1안을 기준으로 최대 3회까지 밀착 수정이 진행됩니다. 초기 방향 재설정이 필요한 경우 추가 협의를 통해 방향을 재정비합니다.',
  },
  {
    q: '원본 파일과 상업적 저작권은 모두 제공되나요?',
    a: '네. 최종 확정된 디자인의 인쇄용 원본(AI, EPS)과 웹·디지털용(SVG, PNG) 파일 일체를 제공드리며, 상표권 출원 및 상업적 활용에 제약이 없도록 소유권을 양도합니다.',
  },
  {
    q: '패키지나 굿즈 인쇄 제작까지 함께 도와주시나요?',
    a: '인쇄소 입고를 위한 칼선 데이터, 별색·금박·형압 사양서 작성은 기본 포함되며, 원하시는 경우 신뢰할 수 있는 협력 인쇄소 매칭 및 초도 감리까지 안내해 드립니다.',
  },
];

export const ServicePage: React.FC<ServicePageProps> = ({ onSelectServiceForInquiry }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
      {/* Header */}
      <section className="pb-14 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8C6239]">SERVICES</p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#171513] mt-3">
          브랜드의 시작과 확장을 위한 디자인 서비스
        </h1>
        <p className="text-base text-[#5C564E] leading-relaxed mt-4 max-w-2xl">
          LUNO DESIGN은 브랜드의 규모와 목표에 따라 가장 합리적이고 밀도 높은 3가지 핵심
          서비스를 제공합니다. 모든 프로젝트는 투명한 일정과 명확한 산출물 기준으로 진행됩니다.
        </p>
      </section>

      {/* 3 Core Services */}
      <section className="divide-y divide-[#E5E0D8]">
        {STUDIO_SERVICES.map((service) => (
          <div key={service.id} className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Summary */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#756D63]">
                  <span className="font-mono-tabular font-semibold text-[#8C6239]">
                    SERVICE {service.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{service.duration}</span>
                </div>

                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#171513] mt-3">
                  {service.title}
                </h2>
                <p className="text-sm font-medium text-[#3D3731] mt-1">{service.koreanTitle}</p>

                <p className="text-base text-[#5C564E] leading-relaxed mt-5">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E5E0D8]">
                  <p className="text-xs text-[#756D63]">추천 대상</p>
                  <p className="text-sm font-medium text-[#171513] mt-1">{service.idealFor}</p>
                </div>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => onSelectServiceForInquiry(`${service.title} (${service.koreanTitle})`)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>이 서비스로 디자인 문의하기</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Right Deliverables & Process */}
            <div className="lg:col-span-7 space-y-8">
              <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-7 md:p-8">
                <h3 className="text-xs font-semibold tracking-[0.14em] text-[#8C6239] mb-5">
                  제공 범위 · DELIVERABLES
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#3D3731]">
                      <Check size={16} className="text-[#8C6239] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#E5E0D8] bg-[#F2EFE9]/60 p-7 md:p-8">
                <h3 className="text-xs font-semibold tracking-[0.14em] text-[#8C6239] mb-5">
                  진행 프로세스 · WORKFLOW
                </h3>
                <div className="space-y-4">
                  {service.process.map((step) => (
                    <div
                      key={step.step}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 pb-4 last:pb-0 border-b last:border-b-0 border-[#E5E0D8]"
                    >
                      <span className="sm:col-span-2 font-mono-tabular text-xs font-medium text-[#8C6239]">
                        STEP {step.step}
                      </span>
                      <span className="sm:col-span-4 text-sm font-semibold text-[#171513]">
                        {step.title}
                      </span>
                      <span className="sm:col-span-6 text-xs text-[#5C564E] leading-relaxed">
                        {step.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* FAQ Section */}
      <section className="pt-14 border-t border-[#E5E0D8]">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">FAQ</p>
          <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
            의뢰 전 자주 묻는 질문
          </h2>
        </div>

        <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] bg-[#FFFFFF]">
          {SERVICE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                >
                  <span className="text-sm md:text-base font-medium text-[#171513]">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[#5C564E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-[#5C564E] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
