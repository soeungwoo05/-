import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Lock,
} from 'lucide-react';
import { PortfolioProject, ProjectCategory } from '../types';
import { BrandImage } from './BrandImage';
import { BrandApplicationBoard, LogoGridDiagram } from './LogoDiagrams';

interface PortfolioPageProps {
  projects: PortfolioProject[];
  selectedProject: PortfolioProject | null;
  onSelectProject: (project: PortfolioProject | null) => void;
  onInquireWithProject: (projectTitle: string) => void;
  onOpenAdmin: () => void;
  isAdminUnlocked: boolean;
}

const FILTER_OPTIONS: ('전체' | ProjectCategory)[] = [
  '전체',
  'Logo Design',
  'Brand Identity',
  'Package Design',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  projects,
  selectedProject,
  onSelectProject,
  onInquireWithProject,
  onOpenAdmin,
  isAdminUnlocked,
}) => {
  const [activeFilter, setActiveFilter] = useState<'전체' | ProjectCategory>('전체');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  if (selectedProject) {
    const primaryColor = selectedProject.brandIdentity.colors[0]?.hex || '#1F1A17';
    const accentColor = selectedProject.brandIdentity.colors[2]?.hex || '#B8925A';
    const currentIndex = projects.findIndex((p) => p.id === selectedProject.id);
    const nextProject =
      projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-16">
        {/* Top Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5E0D8]">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5C564E] hover:text-[#171513] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>포트폴리오 목록으로 돌아가기</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#756D63]">
            <span>{selectedProject.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{selectedProject.year}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedProject.client}</span>
          </div>
        </div>

        {/* Project Hero Overview */}
        <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">
                CASE STUDY · {selectedProject.title}
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#171513] mt-2">
                {selectedProject.title}
              </h1>
              <p className="text-lg font-medium text-[#3D3731] mt-1">
                {selectedProject.koreanTitle}
              </p>
              <p className="text-sm text-[#8C6239] mt-2">{selectedProject.subtitle}</p>
            </div>

            <p className="text-base text-[#5C564E] leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="border-t border-[#E5E0D8] pt-6 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs text-[#756D63]">CLIENT</p>
                <p className="font-medium text-[#171513] mt-1">{selectedProject.client}</p>
              </div>
              <div>
                <p className="text-xs text-[#756D63]">DURATION</p>
                <p className="font-medium text-[#171513] mt-1 font-mono-tabular">
                  {selectedProject.duration}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-[#756D63]">DELIVERABLES</p>
                <p className="text-sm text-[#3D3731] mt-1">
                  {selectedProject.deliverables.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden border border-[#E5E0D8] bg-[#EFECE6]">
              <BrandImage
                src={selectedProject.coverImage}
                alt={selectedProject.koreanTitle}
                title={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Challenge & Background */}
        <section className="py-10 px-7 md:px-10 bg-[#F2EFE9] border border-[#E5E0D8] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
              PROJECT CHALLENGE
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#171513] mt-2">
              브랜드가 직면한 과제
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p className="text-sm md:text-base text-[#3D3731] leading-relaxed">
              {selectedProject.challenge}
            </p>
            <p className="text-xs text-[#5C564E] pt-3 border-t border-[#DED8CE]">
              <span className="font-semibold text-[#171513]">프로젝트 성과:</span>{' '}
              {selectedProject.outcome}
            </p>
          </div>
        </section>

        {/* Section 01: Logo Design (제작 과정 및 시안) */}
        <section className="py-16 border-b border-[#E5E0D8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">
                01. LOGO DESIGN
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#171513]">
                로고 컨셉 및 제작 과정
              </h2>
              <p className="text-sm md:text-base text-[#5C564E] leading-relaxed">
                {selectedProject.logoDesign.concept}
              </p>
              <p className="text-xs text-[#756D63] leading-relaxed">
                {selectedProject.logoDesign.gridDescription}
              </p>

              <div className="pt-4">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[#171513] mb-3">
                  시안 개발 프로세스
                </h3>
                <ol className="space-y-2.5">
                  {selectedProject.logoDesign.processSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-[#3D3731]">
                      <span className="font-mono-tabular text-xs text-[#8C6239] mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LogoGridDiagram
                emblemType={selectedProject.logoDesign.emblemType}
                brandTitle={selectedProject.title}
              />
            </div>
          </div>
        </section>

        {/* Section 02: Brand Identity (컬러, 타이포그래피, 그래픽) */}
        <section className="py-16 border-b border-[#E5E0D8]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">
              02. BRAND IDENTITY
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
              컬러 · 타이포그래피 · 그래픽 시스템
            </h2>
            <p className="text-sm md:text-base text-[#5C564E] leading-relaxed mt-3">
              {selectedProject.brandIdentity.direction}
            </p>
          </div>

          {/* Color Palette */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
            {selectedProject.brandIdentity.colors.map((swatch) => (
              <div key={swatch.hex + swatch.name} className="border border-[#E5E0D8] bg-[#FFFFFF]">
                <div
                  className="h-28 w-full border-b border-[#E5E0D8]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#171513]">{swatch.name}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      aria-label={`${swatch.hex} 복사`}
                      className="text-xs font-mono-tabular text-[#5C564E] hover:text-[#8C6239] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{swatch.hex}</span>
                      {copiedHex === swatch.hex ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                  <p className="text-xs text-[#756D63] mt-1">{swatch.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Typography & Motif */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
                TYPOGRAPHY SYSTEM
              </p>
              <div className="mt-4 space-y-3">
                <div>
                  <span className="text-xs text-[#756D63]">Primary Display</span>
                  <p className="font-display text-2xl font-semibold text-[#171513] mt-0.5">
                    {selectedProject.brandIdentity.typography.primary}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-[#756D63]">Secondary &amp; Body</span>
                  <p className="text-base font-medium text-[#171513] mt-0.5">
                    {selectedProject.brandIdentity.typography.secondary}
                  </p>
                </div>
                <p className="text-xs text-[#5C564E] leading-relaxed pt-2 border-t border-[#EFECE6]">
                  {selectedProject.brandIdentity.typography.note}
                </p>
              </div>
            </div>

            <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
                  GRAPHIC MOTIF
                </p>
                <p className="text-sm md:text-base text-[#3D3731] leading-relaxed mt-4">
                  {selectedProject.brandIdentity.graphicMotif}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EFECE6] flex items-center gap-3">
                <div className="h-3 flex-1 bg-[#FAF8F5] border border-[#E5E0D8] flex overflow-hidden">
                  {selectedProject.brandIdentity.colors.map((c) => (
                    <div
                      key={c.name}
                      className="flex-1 h-full"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono-tabular text-[#756D63]">COLOR HARMONY</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Brand Application (컵, 쇼핑백, 스티커 등 굿즈) */}
        <section className="py-16 border-b border-[#E5E0D8]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-[0.16em] text-[#8C6239]">
              03. BRAND APPLICATION
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#171513] mt-2">
              실물 굿즈 &amp; 매체 적용
            </h2>
            <p className="text-sm md:text-base text-[#5C564E] leading-relaxed mt-3">
              {selectedProject.brandApplication.overview}
            </p>
          </div>

          <BrandApplicationBoard
            brandTitle={selectedProject.title}
            items={selectedProject.brandApplication.items}
            primaryHex={primaryColor}
            accentHex={accentColor}
          />

          {selectedProject.galleryImages.length > 1 && (
            <div
              className={`grid grid-cols-1 gap-6 mt-8 ${
                selectedProject.galleryImages.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {selectedProject.galleryImages.map((img, idx) => {
                const isLogoAsset = img.endsWith('.png');
                return (
                  <div
                    key={`${img}-${idx}`}
                    className={`aspect-[4/3] overflow-hidden border border-[#E5E0D8] ${
                      isLogoAsset ? 'bg-white p-6' : 'bg-[#EFECE6]'
                    }`}
                  >
                    <BrandImage
                      src={img}
                      alt={`${selectedProject.title} 어플리케이션 갤러리 ${idx + 1}`}
                      title={selectedProject.title}
                      className={
                        isLogoAsset
                          ? 'w-full h-full object-contain'
                          : 'w-full h-full object-cover'
                      }
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Detail Footer CTA & Next Project */}
        <section className="pt-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onInquireWithProject(selectedProject.title)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors cursor-pointer"
            >
              <span>이 프로젝트 스타일로 상담 문의하기</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(null)}
              className="px-6 py-3.5 text-sm font-medium border border-[#D8D1C7] text-[#171513] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              전체 목록 보기
            </button>
          </div>

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="text-left md:text-right group cursor-pointer"
            >
              <span className="text-xs text-[#756D63] block">NEXT PROJECT</span>
              <span className="font-display text-xl font-semibold text-[#171513] group-hover:text-[#8C6239] inline-flex items-center gap-1.5 mt-0.5">
                <span>
                  {nextProject.title} · {nextProject.koreanTitle}
                </span>
                <ArrowUpRight size={16} />
              </span>
            </button>
          )}
        </section>
      </div>
    );
  }

  const filteredProjects =
    activeFilter === '전체'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
      {/* Portfolio Header */}
      <section className="pb-10 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8C6239]">PORTFOLIO</p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-3">
          <div>
            <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#171513]">
              브랜드의 본질을 담은 디자인 아카이브
            </h1>
            <p className="text-base text-[#5C564E] mt-3 max-w-2xl">
              대표 프로젝트 LUNO를 비롯한 다양한 로고, 브랜드 아이덴티티, 패키지 디자인 작업물을
              클릭해 제작 과정과 실물 적용 사례를 확인해 보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#D8D1C7] bg-[#FFFFFF] text-[#5C564E] hover:text-[#171513] hover:border-[#8C6239] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <Lock size={13} />
            <span>{isAdminUnlocked ? 'Admin 포트폴리오 수정' : 'Admin 관리'}</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-8">
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                    : 'bg-[#FFFFFF] text-[#5C564E] border-[#E5E0D8] hover:border-[#171513] hover:text-[#171513]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center border-b border-[#E5E0D8]">
          <p className="text-base text-[#5C564E]">선택하신 카테고리에 등록된 프로젝트가 없습니다.</p>
          <button
            type="button"
            onClick={() => setActiveFilter('전체')}
            className="mt-4 px-5 py-2.5 text-xs font-medium bg-[#171513] text-[#FAF8F5] cursor-pointer"
          >
            전체 프로젝트 보기
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {filteredProjects.map((project, idx) => {
            const isLeadCard = idx === 0 && activeFilter === '전체';
            return (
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
                  isLeadCard ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#F2EFE9] ${
                    isLeadCard
                      ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]'
                      : 'aspect-[4/3]'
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
                    isLeadCard ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#756D63]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                      {project.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#8C6239] font-medium">Featured</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#171513] mt-3 group-hover:text-[#8C6239] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm font-medium text-[#3D3731] mt-1">
                      {project.koreanTitle}
                    </p>
                    <p className="text-sm text-[#5C564E] leading-relaxed mt-4">
                      {project.summary}
                    </p>

                    {isLeadCard && (
                      <div className="mt-6 pt-5 border-t border-[#EFECE6] grid grid-cols-2 gap-3 text-xs text-[#5C564E]">
                        <span>01. 달과 커피콩 로고 시안</span>
                        <span>02. 컬러·서체 시스템</span>
                        <span>03. 컵·쇼핑백·스티커</span>
                        <span>04. 통합 브랜드 가이드</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#EFECE6] flex items-center justify-between text-xs font-medium text-[#171513]">
                    <span>프로젝트 상세 보기</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
