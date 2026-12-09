import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO, STUDIO_SERVICES } from '../data/studioData';
import { PageId, PortfolioProject } from '../types';
import { BrandImage } from './BrandImage';

interface HomePageProps {
  projects: PortfolioProject[];
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  projects,
  onNavigate,
  onSelectProject,
}) => {
  const flagshipProject = projects[0];
  const showcaseProjects = projects.slice(0, 4);

  return (
    <div>
      {/* 01. Hero Split Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 md:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8C6239] mb-5">
                LUNO · BRAND IDENTITY STUDIO
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.1vw,3.75rem)] font-semibold leading-[1.15] tracking-tight text-[#171513]">
                {STUDIO_INFO.heroSloganKo}
              </h1>

              <p className="font-display italic text-xl md:text-2xl text-[#5C564E] mt-4">
                {STUDIO_INFO.heroSloganEn}
              </p>

              <p className="text-base text-[#5C564E] leading-relaxed mt-6 max-w-xl">
                {STUDIO_INFO.heroSubEn} 예비 창업자와 소상공인, 개인 브랜드가 가진 고유한 온도와
                철학을 오래 기억되는 로고와 브랜드 아이덴티티로 정교하게 시각화합니다.
              </p>
            </div>

            <div className="pt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>포트폴리오 보기</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium border border-[#171513] text-[#171513] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>디자인 문의</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Flagship Showcase Image */}
          <div className="lg:col-span-6">
            {flagshipProject && (
              <div
                onClick={() => onSelectProject(flagshipProject)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(flagshipProject);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative h-full min-h-[340px] lg:min-h-[480px] overflow-hidden border border-[#E5E0D8] bg-[#EFECE6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6239]"
              >
                <BrandImage
                  src={flagshipProject.coverImage}
                  alt={`${flagshipProject.title} 대표 브랜드 아이덴티티 쇼케이스`}
                  title={flagshipProject.title}
                  className="w-full h-full lg:h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 md:p-8 text-[#FAF8F5]">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.14em] text-[#D4B07A]">
                        Featured Project · {flagshipProject.year}
                      </p>
                      <h2 className="font-display text-2xl md:text-3xl font-semibold mt-1">
                        {flagshipProject.title} — {flagshipProject.koreanTitle}
                      </h2>
                      <p className="text-xs md:text-sm text-[#EAE5DD] mt-1">
                        {flagshipProject.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-white/40 text-white group-hover:bg-[#FAF8F5] group-hover:text-[#171513] transition-colors shrink-0">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E5E0D8] bg-[#FFFFFF] mt-10 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E0D8]">
          <div className="p-6">
            <p className="font-display text-3xl font-semibold text-[#171513] font-mono-tabular">
              68+
            </p>
            <p className="text-xs text-[#5C564E] mt-1.5">누적 브랜드 아이덴티티 완수</p>
          </div>
          <div className="p-6">
            <p className="font-display text-3xl font-semibold text-[#171513] font-mono-tabular">
              98%
            </p>
            <p className="text-xs text-[#5C564E] mt-1.5">클라이언트 만족 및 지인 추천율</p>
          </div>
          <div className="p-6">
            <p className="font-display text-3xl font-semibold text-[#171513] font-mono-tabular">
              4–6주
            </p>
            <p className="text-xs text-[#5C564E] mt-1.5">체계적인 밀착 브랜딩 평균 기간</p>
          </div>
          <div className="p-6">
            <p className="font-display text-3xl font-semibold text-[#171513] font-mono-tabular">
              1:1
            </p>
            <p className="text-xs text-[#5C564E] mt-1.5">하청 없는 대표 디자이너 전담 디렉팅</p>
          </div>
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <div className="border-y border-[#E5E0D8] bg-[#F2EFE9] py-3 overflow-hidden select-none">
        <div className="animate-marquee text-xs tracking-[0.22em] text-[#5C564E]">
          <span className="mx-6">LUNO DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">LOGO DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">BRAND IDENTITY</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">PACKAGE DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">DESIGN THAT TELLS YOUR STORY</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">LUNO DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">LOGO DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">BRAND IDENTITY</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">PACKAGE DESIGN</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">DESIGN THAT TELLS YOUR STORY</span>
          <span aria-hidden="true">·</span>
        </div>
      </div>

      {/* 02. Selected Portfolio Preview (LUNO First) */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E0D8]">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">SELECTED WORKS</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#171513] mt-2">
              실제 결과물로 증명하는 브랜드의 변화
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#171513] hover:text-[#8C6239] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>전체 포트폴리오 보기 ({projects.length})</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          {showcaseProjects.map((project, index) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group border border-[#E5E0D8] bg-[#FFFFFF] overflow-hidden cursor-pointer transition-colors hover:border-[#8C6239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6239] ${
                index === 0 ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
              }`}
            >
              <div
                className={`overflow-hidden bg-[#F2EFE9] ${
                  index === 0 ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]' : 'aspect-[4/3]'
                }`}
              >
                <BrandImage
                  src={project.coverImage}
                  alt={project.koreanTitle}
                  title={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div
                className={`p-7 md:p-9 flex flex-col justify-between ${
                  index === 0 ? 'lg:col-span-5' : 'flex-1'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#756D63]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{project.year}</span>
                    {index === 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8C6239] font-medium">Signature Project</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#171513] mt-3 group-hover:text-[#8C6239] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[#3D3731] mt-1">{project.koreanTitle}</p>
                  <p className="text-sm text-[#5C564E] leading-relaxed mt-4">{project.summary}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EFECE6] flex items-center justify-between text-xs font-medium text-[#171513]">
                  <span>로고 · 아이덴티티 · 어플리케이션 상세 보기</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03. Brief Service Overview */}
      <section className="bg-[#F2EFE9] border-y border-[#E5E0D8] py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DED8CE]">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">SERVICES</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#171513] mt-2">
                브랜드 성장 단계에 맞춘 3가지 핵심 서비스
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('service')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#171513] hover:text-[#8C6239] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>서비스 범위 및 소요 기간 자세히 보기</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {STUDIO_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[#8C6239]">
                    {service.number}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#171513] mt-2">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-[#5C564E] mt-1">{service.koreanTitle}</p>
                  <p className="text-sm text-[#5C564E] leading-relaxed mt-4">
                    {service.tagline}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E5E0D8] flex items-center justify-between text-xs">
                  <span className="text-[#756D63] font-mono-tabular">{service.duration}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('service')}
                    className="font-medium text-[#171513] hover:text-[#8C6239] cursor-pointer"
                  >
                    상세 안내 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Philosophy */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">PHILOSOPHY</p>
            <blockquote className="font-display text-2xl md:text-3xl leading-[1.45] text-[#171513] mt-4">
              “{STUDIO_INFO.aboutQuote}”
            </blockquote>
            <p className="text-sm text-[#5C564E] leading-relaxed mt-5">
              좋은 디자인은 단순히 예쁜 그림이 아니라, 고객이 브랜드를 처음 마주하는 순간 신뢰를
              느끼게 만드는 가장 강력한 언어입니다.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#171513] hover:text-[#8C6239] mt-6 cursor-pointer"
            >
              <span>디자이너 소개 및 작업 방식 보기</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-6">
              <span className="font-mono-tabular text-xs text-[#8C6239]">01</span>
              <h3 className="text-sm font-semibold text-[#171513] mt-2">본질의 발견</h3>
              <p className="text-xs text-[#5C564E] leading-relaxed mt-2">
                보여주기 위한 꾸밈이 아닌, 브랜드 고유의 이유와 스토리에서 출발합니다.
              </p>
            </div>
            <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-6">
              <span className="font-mono-tabular text-xs text-[#8C6239]">02</span>
              <h3 className="text-sm font-semibold text-[#171513] mt-2">절제된 조형미</h3>
              <p className="text-xs text-[#5C564E] leading-relaxed mt-2">
                작은 명함부터 대형 간판까지 흔들리지 않는 비례감과 품격을 설계합니다.
              </p>
            </div>
            <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-6">
              <span className="font-mono-tabular text-xs text-[#8C6239]">03</span>
              <h3 className="text-sm font-semibold text-[#171513] mt-2">실무형 확장</h3>
              <p className="text-xs text-[#5C564E] leading-relaxed mt-2">
                굿즈와 패키지로 자연스럽게 이어지는 완성도 높은 시스템을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Bottom Conversion Banner */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 pb-20">
        <div className="bg-[#171513] text-[#FAF8F5] px-8 py-14 md:px-14 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.16em] text-[#D4B07A]">START A PROJECT</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mt-2">
              당신의 브랜드 이야기를 함께 시작할 준비가 되셨나요?
            </h2>
            <p className="text-sm text-[#B8B0A4] mt-3 leading-relaxed">
              예비 창업 단계의 고민부터 리브랜딩 방향성까지 편하게 들려주세요. 영업일 기준 24시간
              이내에 맞춤형 상담 안내를 드립니다.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-medium bg-[#FAF8F5] text-[#171513] hover:bg-[#D4B07A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>무료 브랜드 상담 문의하기</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};
