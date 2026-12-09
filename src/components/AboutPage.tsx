import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ABOUT_CAPABILITIES,
  STUDIO_INFO,
  STUDIO_TOOLS,
} from '../data/studioData';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: '사전 브리프 & 1:1 인터뷰',
    detail: '브랜드가 추구하는 가치, 타깃 고객, 경쟁 환경을 파악하기 위해 구조화된 질문지와 대면·유선 미팅을 진행합니다.',
  },
  {
    step: '02',
    title: '전략 리서치 & 방향성 제안',
    detail: '시장 내 시각적 포지셔닝을 도출하고 컬러, 서체, 질감의 무드보드를 공유해 방향을 합의합니다.',
  },
  {
    step: '03',
    title: '로고 및 핵심 아이덴티티 시안',
    detail: '이야기가 담긴 로고 시안과 실제 컵·패키지·명함에 적용된 목업을 함께 제안해 직관적인 결정을 돕습니다.',
  },
  {
    step: '04',
    title: '정교화 및 어플리케이션 확장',
    detail: '피드백을 바탕으로 조형 비율을 다듬고, 인쇄 후가공 및 온·오프라인 매체 전반으로 시스템을 확장합니다.',
  },
  {
    step: '05',
    title: '브랜드 가이드북 & 원본 납품',
    detail: '향후 브랜드가 스스로 일관성을 유지할 수 있도록 상세한 가이드라인 북과 모든 원본 파일을 전달합니다.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
      {/* Page Header & Signature Quote */}
      <section className="pb-16 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8C6239]">
          ABOUT LUNO
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold leading-[1.25] text-[#171513] mt-4 max-w-4xl">
          “{STUDIO_INFO.aboutQuote}”
        </h1>
      </section>

      {/* Designer Introduction (No Photo Editorial Layout) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 py-16 border-b border-[#E5E0D8] items-start">
        <div className="lg:col-span-4 border border-[#E5E0D8] bg-[#FFFFFF] p-8 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6239]">
              DESIGNER PROFILE
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#171513] mt-2">
              {STUDIO_INFO.designerName}
            </h3>
            <p className="text-xs text-[#5C564E] mt-1">{STUDIO_INFO.designerRole}</p>
          </div>

          <div className="pt-5 border-t border-[#EFECE6] space-y-3 text-sm">
            <div>
              <p className="text-xs text-[#756D63]">EXPERIENCE</p>
              <p className="font-medium text-[#171513] mt-0.5">브랜드 &amp; 로고 디자인 전담 디렉팅</p>
            </div>
            <div>
              <p className="text-xs text-[#756D63]">PHONE</p>
              <p className="font-medium text-[#171513] font-mono-tabular mt-0.5">
                {STUDIO_INFO.phone}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#756D63]">EMAIL</p>
              <p className="font-medium text-[#171513] mt-0.5">{STUDIO_INFO.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="w-full py-3 px-4 text-xs font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors cursor-pointer"
          >
            1:1 디자인 상담 문의하기
          </button>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between py-1">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#756D63]">
              <span className="font-medium text-[#8C6239]">{STUDIO_INFO.designerRole}</span>
              <span aria-hidden="true">·</span>
              <span>LUNO</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#171513] mt-3">
              안녕하세요, LUNO 디자이너 대표 디자이너 조성우입니다.
            </h2>

            <div className="space-y-4 text-base text-[#5C564E] leading-relaxed mt-6">
              <p>
                로고와 브랜드 아이덴티티를 의뢰하시는 많은 창업자분들이 “우리 브랜드만의 특별함을
                어떻게 한눈에 보여줄 수 있을까”를 가장 깊이 고민하십니다.
              </p>
              <p>
                LUNO는 화려한 장식이나 일시적인 유행보다 브랜드의 본질에 집중합니다. 대표님과의
                깊이 있는 대화를 통해 숨어 있던 브랜드의 성격을 길어 올리고, 단순하면서도 따뜻한
                조형 언어로 고객의 마음에 오래 남는 디자인을 완성합니다.
              </p>
              <p>
                상담부터 리서치, 로고 스케치, 인쇄 감리까지 모든 과정을 외부 하청 없이 직접
                진행하며, 소규모 브랜드가 시장에서 단단한 신뢰를 얻을 수 있도록 끝까지
                함께합니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#E5E0D8]">
            <div>
              <p className="text-xs text-[#756D63]">DESIGN PHILOSOPHY 01</p>
              <p className="text-sm font-semibold text-[#171513] mt-1">본질의 발견</p>
              <p className="text-xs text-[#5C564E] mt-1 leading-relaxed">
                보여주기 위한 꾸밈이 아닌, 브랜드 고유의 이유에서 출발합니다.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#756D63]">DESIGN PHILOSOPHY 02</p>
              <p className="text-sm font-semibold text-[#171513] mt-1">절제된 조형미</p>
              <p className="text-xs text-[#5C564E] mt-1 leading-relaxed">
                작은 명함부터 대형 간판까지 흔들리지 않는 비례감을 설계합니다.
              </p>
            </div>
            <div>
              <p className="text-xs text-[#756D63]">DESIGN PHILOSOPHY 03</p>
              <p className="text-sm font-semibold text-[#171513] mt-1">지속 가능한 확장</p>
              <p className="text-xs text-[#5C564E] mt-1 leading-relaxed">
                굿즈와 패키지로 자연스럽게 이어지는 실무형 시스템을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 border-b border-[#E5E0D8]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">CAPABILITIES</p>
          <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
            LUNO가 가장 잘하는 일
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {ABOUT_CAPABILITIES.map((cap) => (
            <div key={cap.number} className="border border-[#E5E0D8] bg-[#FFFFFF] p-7">
              <span className="font-mono-tabular text-xs text-[#8C6239]">{cap.number}.</span>
              <h3 className="text-base font-semibold text-[#171513] mt-3">{cap.title}</h3>
              <p className="text-sm text-[#5C564E] leading-relaxed mt-3">{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Working Process */}
      <section className="py-16 border-b border-[#E5E0D8]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">WORK PROCESS</p>
          <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
            투명하고 체계적인 5단계 작업 방식
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] bg-[#FFFFFF]">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-6 md:px-8 items-start"
            >
              <div className="md:col-span-2 font-mono-tabular text-sm font-medium text-[#8C6239]">
                STEP {item.step}
              </div>
              <div className="md:col-span-4 text-base font-semibold text-[#171513]">
                {item.title}
              </div>
              <div className="md:col-span-6 text-sm text-[#5C564E] leading-relaxed">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools & Technical Expertise */}
      <section className="py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">
              TOOLS &amp; CRAFT
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
              정밀한 완성도를 위한 전문 툴 및 인쇄 기술
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#171513] hover:text-[#8C6239] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>포트폴리오에서 결과물 확인하기</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {STUDIO_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="border border-[#E5E0D8] bg-[#FAF8F5] px-6 py-5 flex flex-col justify-between"
            >
              <span className="text-sm font-semibold text-[#171513]">{tool.name}</span>
              <span className="text-xs text-[#5C564E] mt-1.5">{tool.role}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
