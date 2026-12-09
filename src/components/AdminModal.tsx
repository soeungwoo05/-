import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DesignInquiry,
  PortfolioProject,
  ProjectCategory,
} from '../types';
import { BrandImage } from './BrandImage';

interface AdminModalProps {
  isOpen: boolean;
  isUnlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onClose: () => void;
  projects: PortfolioProject[];
  onSaveProjects: (projects: PortfolioProject[]) => void;
  onResetProjects: () => void;
  inquiries: DesignInquiry[];
  onUpdateInquiries: (inquiries: DesignInquiry[]) => void;
}

const STUDIO_IMAGE_PRESETS = [
  {
    label: 'LUNO 공식 브랜드 로고 (투명)',
    url: '/assets/aistudio/______2d048c21.png',
  },
  {
    label: 'LUNO 박스 & 명함 쇼케이스',
    url: '/src/assets/images/luno_custom_showcase_1796792529539.jpg',
  },
  {
    label: '로스터리 굿즈 & 쇼핑백',
    url: '/src/assets/images/luno_applications_1796791788821.jpg',
  },
  {
    label: '보태니컬 스킨케어 패키지',
    url: '/src/assets/images/project_sola_skincare_1796791788699.jpg',
  },
  {
    label: '베이커리 린넨 & 크라프트',
    url: '/src/assets/images/project_onda_bakery_1796791788979.jpg',
  },
  {
    label: '도자기 공예 기프트 박스',
    url: '/src/assets/images/project_mori_ceramics_1796791790051.jpg',
  },
];

function createEmptyProject(): PortfolioProject {
  const timestamp = Date.now();
  return {
    id: `proj-${timestamp}`,
    slug: `brand-project-${timestamp}`,
    title: 'NEW BRAND',
    koreanTitle: '신규 브랜드 프로젝트',
    subtitle: '브랜드의 고유한 이야기를 담은 시각 아이덴티티',
    category: 'Logo Design',
    year: String(new Date().getFullYear()),
    client: 'Client Studio',
    duration: '4 Weeks',
    featured: false,
    coverImage: '/src/assets/images/luno_hero_showcase_1796791786546.jpg',
    galleryImages: [],
    summary:
      '클라이언트의 브랜드 철학과 시장 포지셔닝을 반영하여 설계한 로고 및 브랜드 아이덴티티 프로젝트입니다.',
    challenge:
      '차별화된 브랜드 인상과 실물 매체에서의 선명한 적용성을 동시에 확보하는 것이 핵심 과제였습니다.',
    logoDesign: {
      concept: '브랜드의 핵심 상징을 간결한 기하학적 비례로 정리한 워드마크 및 심볼 디자인입니다.',
      processSteps: [
        '브랜드 인터뷰 및 키워드 도출',
        '3가지 핵심 로고 시안 개발',
        '그리드 정교화 및 최종 가이드 완성',
      ],
      gridDescription: '균형 잡힌 비례 그리드를 적용해 소형 인쇄물에서도 높은 가독성을 유지합니다.',
      emblemType: 'custom',
    },
    brandIdentity: {
      direction: '절제된 뉴트럴 톤과 포인트 컬러의 조화로 신뢰감 있는 인상을 구축했습니다.',
      typography: {
        primary: 'Cormorant Garamond SemiBold',
        secondary: 'Plus Jakarta Sans & Noto Sans KR',
        note: '고급스러운 세리프 제목과 명료한 본문 서체의 대비로 위계를 정립했습니다.',
      },
      colors: [
        { name: 'Deep Ink', hex: '#171513', role: 'Primary Ink' },
        { name: 'Warm Paper', hex: '#FAF8F5', role: 'Canvas' },
        { name: 'Muted Bronze', hex: '#8C6239', role: 'Accent' },
        { name: 'Stone Gray', hex: '#5C564E', role: 'Body Text' },
      ],
      graphicMotif: '헤어라인 구분선과 미니멀 엠블럼 스탬프를 전 매체에 일관되게 활용했습니다.',
    },
    brandApplication: {
      overview: '명함, 컵, 쇼핑백 등 고객이 직접 만지는 접점 전반에 브랜드 시스템을 적용했습니다.',
      items: [
        {
          title: '스테이셔너리 & 명함',
          description: '두꺼운 코튼 지류와 형압 가공으로 첫인상의 품격을 높였습니다.',
          spec: '400g 코튼지 · 형압 가공',
        },
        {
          title: '패키지 쇼핑백',
          description: '무광 색지 위에 심볼을 정갈하게 배치해 브랜드 인지도를 강화했습니다.',
          spec: '250g 무광 색지 · 별색 인쇄',
        },
        {
          title: '실링 스티커',
          description: '포장 봉인용 원형 스티커로 디테일한 마감 완성도를 더했습니다.',
          spec: '45mm 모조지 스티커',
        },
      ],
    },
    deliverables: ['심볼 & 워드마크 로고', '브랜드 컬러 & 서체 가이드', '어플리케이션 3종'],
    outcome: '브랜드 론칭 및 온·오프라인 채널 통합 시각 아이덴티티 성공적 적용',
  };
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  isUnlocked,
  onUnlock,
  onLock,
  onClose,
  projects,
  onSaveProjects,
  onResetProjects,
  inquiries,
  onUpdateInquiries,
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'inquiries'>('projects');
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');

  if (!isOpen) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === '1111') {
      setAuthError('');
      setPasswordInput('');
      onUnlock();
    } else {
      setAuthError('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
    }
  };

  const showToast = (msg: string) => {
    setSaveNotice(msg);
    window.setTimeout(() => setSaveNotice(''), 2200);
  };

  const handleMoveProject = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const updated = [...projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    onSaveProjects(updated);
    showToast('프로젝트 순서가 변경되었습니다.');
  };

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    onSaveProjects(updated);
    setConfirmDeleteId(null);
    showToast('프로젝트가 삭제되었습니다.');
  };

  const handleSaveEditingProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const exists = projects.some((p) => p.id === editingProject.id);
    const updated = exists
      ? projects.map((p) => (p.id === editingProject.id ? editingProject : p))
      : [editingProject, ...projects];
    onSaveProjects(updated);
    setEditingProject(null);
    showToast('포트폴리오 내용이 저장되었습니다.');
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProject({ ...editingProject, coverImage: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleInquiryStatusChange = (id: string, status: DesignInquiry['status']) => {
    const updated = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    onUpdateInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    onUpdateInquiries(updated);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="LUNO DESIGN 관리자 메뉴"
    >
      {!isUnlocked ? (
        <div className="w-full max-w-md bg-[#FAF8F5] border border-[#E5E0D8] p-8 shadow-xl">
          <div className="flex items-center justify-between pb-5 border-b border-[#E5E0D8]">
            <div className="flex items-center gap-2 text-[#171513]">
              <Lock size={16} className="text-[#8C6239]" />
              <h2 className="font-display text-2xl font-semibold">Admin Access</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="p-1.5 text-[#5C564E] hover:text-[#171513] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handlePasswordSubmit} className="pt-6 space-y-4">
            <p className="text-sm text-[#5C564E]">
              포트폴리오 수정 및 문의 내역 관리를 위해 관리자 비밀번호를 입력해 주세요.
            </p>

            {authError && (
              <div
                role="alert"
                className="p-3 bg-[#FDF4F2] border border-[#C25E4A] text-xs font-medium text-[#8C2F1D]"
              >
                {authError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-[#3D3731] mb-1.5"
              >
                비밀번호
              </label>
              <input
                id="admin-password"
                type="password"
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="비밀번호 4자리 입력"
                className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-white focus:outline-none focus:border-[#8C6239]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium border border-[#D8D1C7] text-[#5C564E] hover:text-[#171513] cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors cursor-pointer"
              >
                관리자 로그인
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="w-full max-w-5xl bg-[#FAF8F5] border border-[#E5E0D8] shadow-2xl max-h-[90vh] flex flex-col">
          {/* Admin Header */}
          <div className="px-6 md:px-8 py-5 border-b border-[#E5E0D8] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6239]">
                LUNO DESIGN ADMIN
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#171513]">
                포트폴리오 및 문의 관리 스튜디오
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {saveNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3A6B4C] bg-[#EDF5F0] px-3 py-1.5 border border-[#B8D9C5]">
                  <Check size={13} />
                  {saveNotice}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  onLock();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D8D1C7] text-[#5C564E] hover:text-[#171513] cursor-pointer"
              >
                <LogOut size={13} />
                <span>잠금</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="관리자 창 닫기"
                className="p-2 text-[#5C564E] hover:text-[#171513] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Admin Tabs */}
          <div className="px-6 md:px-8 py-3 border-b border-[#E5E0D8] bg-[#F2EFE9] flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('projects');
                  setEditingProject(null);
                }}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                    : 'bg-white text-[#5C564E] border-[#D8D1C7] hover:text-[#171513]'
                }`}
              >
                포트폴리오 관리 ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('inquiries');
                  setEditingProject(null);
                }}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  activeTab === 'inquiries'
                    ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                    : 'bg-white text-[#5C564E] border-[#D8D1C7] hover:text-[#171513]'
                }`}
              >
                접수된 디자인 문의 ({inquiries.length})
              </button>
            </div>

            {activeTab === 'projects' && !editingProject && (
              <div className="flex items-center gap-2">
                {confirmReset ? (
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 border border-[#C25E4A]">
                    <span className="text-xs text-[#8C2F1D]">초기화할까요?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProjects();
                        setConfirmReset(false);
                        showToast('기본 포트폴리오로 복원되었습니다.');
                      }}
                      className="text-xs font-semibold text-[#8C2F1D] underline cursor-pointer"
                    >
                      확인
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="text-xs text-[#5C564E] cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs border border-[#D8D1C7] bg-white text-[#5C564E] hover:text-[#171513] cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>기본값 초기화</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setEditingProject(createEmptyProject())}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#8C6239] text-white hover:bg-[#171513] transition-colors cursor-pointer"
                >
                  <Plus size={14} />
                  <span>새 프로젝트 추가</span>
                </button>
              </div>
            )}
          </div>

          {/* Admin Body */}
          <div className="p-6 md:p-8 overflow-y-auto flex-1">
            {activeTab === 'projects' && !editingProject && (
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className="border border-[#E5E0D8] bg-[#FFFFFF] p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-16 shrink-0 border border-[#E5E0D8] overflow-hidden bg-[#F2EFE9]">
                        <BrandImage
                          src={project.coverImage}
                          alt={project.koreanTitle}
                          title={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#756D63]">
                          <span className="font-mono-tabular">#{index + 1}</span>
                          <span aria-hidden="true">·</span>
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
                        <h3 className="font-display text-xl font-semibold text-[#171513] mt-0.5">
                          {project.title}{' '}
                          <span className="font-sans text-sm font-normal text-[#5C564E]">
                            ({project.koreanTitle})
                          </span>
                        </h3>
                        <p className="text-xs text-[#5C564E] mt-1 line-clamp-1">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveProject(index, -1)}
                        disabled={index === 0}
                        aria-label="위로 이동"
                        className="p-2 border border-[#E5E0D8] text-[#5C564E] hover:text-[#171513] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveProject(index, 1)}
                        disabled={index === projects.length - 1}
                        aria-label="아래로 이동"
                        className="p-2 border border-[#E5E0D8] text-[#5C564E] hover:text-[#171513] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingProject(JSON.parse(JSON.stringify(project)))}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#171513] text-[#171513] hover:bg-[#171513] hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 size={13} />
                        <span>수정</span>
                      </button>

                      {confirmDeleteId === project.id ? (
                        <div className="flex items-center gap-1.5 border border-[#C25E4A] bg-[#FDF4F2] px-2.5 py-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(project.id)}
                            className="text-xs font-semibold text-[#8C2F1D] cursor-pointer"
                          >
                            삭제확인
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-xs text-[#5C564E] cursor-pointer"
                          >
                            취소
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(project.id)}
                          aria-label={`${project.title} 삭제`}
                          className="p-2 border border-[#E5E0D8] text-[#8C2F1D] hover:bg-[#FDF4F2] cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Project Editor Form */}
            {activeTab === 'projects' && editingProject && (
              <form onSubmit={handleSaveEditingProject} className="space-y-8">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <h3 className="font-display text-2xl font-semibold text-[#171513]">
                    {projects.some((p) => p.id === editingProject.id)
                      ? `프로젝트 수정 — ${editingProject.title}`
                      : '새 프로젝트 등록'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="text-xs text-[#5C564E] hover:text-[#171513] underline cursor-pointer"
                  >
                    목록으로 돌아가기
                  </button>
                </div>

                {/* Basic Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-white p-6 border border-[#E5E0D8]">
                  <div>
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      영문 브랜드명 *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      한글 프로젝트명 *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingProject.koreanTitle}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, koreanTitle: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      카테고리
                    </label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as ProjectCategory,
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    >
                      <option value="Logo Design">Logo Design</option>
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="Package Design">Package Design</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      부제목 (한 줄 컨셉 요약)
                    </label>
                    <input
                      type="text"
                      value={editingProject.subtitle}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, subtitle: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        연도
                      </label>
                      <input
                        type="text"
                        value={editingProject.year}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, year: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        기간
                      </label>
                      <input
                        type="text"
                        value={editingProject.duration}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, duration: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      클라이언트명
                    </label>
                    <input
                      type="text"
                      value={editingProject.client}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, client: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                      로고 다이어그램 스타일
                    </label>
                    <select
                      value={editingProject.logoDesign.emblemType}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          logoDesign: {
                            ...editingProject.logoDesign,
                            emblemType: e.target
                              .value as PortfolioProject['logoDesign']['emblemType'],
                          },
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                    >
                      <option value="luno">LUNO (달과 커피콩)</option>
                      <option value="aurum">AURUM (로스터리 엠블럼)</option>
                      <option value="aurora">AURORA (보태니컬 세리프)</option>
                      <option value="flour">FLOUR &amp; STONE (베이커리)</option>
                      <option value="terra">STUDIO TERRA (도자기 공예)</option>
                      <option value="custom">기본 기하학 심볼</option>
                    </select>
                  </div>

                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-sm text-[#171513] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProject.featured}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, featured: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#8C6239]"
                      />
                      <span>대표 프로젝트(Featured)로 표시</span>
                    </label>
                  </div>
                </div>

                {/* Cover Image Selector / Upload */}
                <div className="bg-white p-6 border border-[#E5E0D8] space-y-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6239]">
                    대표 이미지 설정
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-4 aspect-[4/3] border border-[#E5E0D8] overflow-hidden bg-[#F2EFE9]">
                      <BrandImage
                        src={editingProject.coverImage}
                        alt={editingProject.koreanTitle}
                        title={editingProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="md:col-span-8 space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-[#3D3731] mb-1">
                          이미지 경로 또는 URL
                        </label>
                        <input
                          type="text"
                          value={editingProject.coverImage}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, coverImage: e.target.value })
                          }
                          className="w-full px-3 py-2 text-xs font-mono-tabular border border-[#D8D1C7] bg-[#FAF8F5]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#171513] text-white cursor-pointer hover:bg-[#8C6239]">
                          <Upload size={13} />
                          <span>내 PC 이미지 업로드</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        {STUDIO_IMAGE_PRESETS.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() =>
                              setEditingProject({ ...editingProject, coverImage: preset.url })
                            }
                            className="px-2.5 py-1.5 text-xs border border-[#D8D1C7] bg-[#FAF8F5] hover:border-[#8C6239] cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative & Case Study Content */}
                <div className="bg-white p-6 border border-[#E5E0D8] space-y-5">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6239]">
                    프로젝트 스토리 및 상세 내용
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        프로젝트 개요 (Summary)
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.summary}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, summary: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        해결 과제 (Challenge)
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.challenge}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, challenge: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        로고 디자인 컨셉
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.logoDesign.concept}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            logoDesign: {
                              ...editingProject.logoDesign,
                              concept: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3D3731] mb-1.5">
                        프로젝트 성과 (Outcome)
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.outcome}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, outcome: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-[#D8D1C7] bg-[#FAF8F5]"
                      />
                    </div>
                  </div>

                  {/* Color Palette Editing */}
                  <div className="pt-4 border-t border-[#EFECE6]">
                    <p className="text-xs font-medium text-[#3D3731] mb-3">
                      Brand Identity 컬러 팔레트
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {editingProject.brandIdentity.colors.map((swatch, idx) => (
                        <div
                          key={idx}
                          className="p-3 border border-[#E5E0D8] bg-[#FAF8F5] space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={swatch.hex}
                              onChange={(e) => {
                                const colors = [...editingProject.brandIdentity.colors];
                                colors[idx] = { ...colors[idx], hex: e.target.value };
                                setEditingProject({
                                  ...editingProject,
                                  brandIdentity: { ...editingProject.brandIdentity, colors },
                                });
                              }}
                              className="w-7 h-7 border border-[#D8D1C7] cursor-pointer"
                            />
                            <input
                              type="text"
                              value={swatch.hex}
                              onChange={(e) => {
                                const colors = [...editingProject.brandIdentity.colors];
                                colors[idx] = { ...colors[idx], hex: e.target.value };
                                setEditingProject({
                                  ...editingProject,
                                  brandIdentity: { ...editingProject.brandIdentity, colors },
                                });
                              }}
                              className="w-full px-2 py-1 text-xs font-mono-tabular border border-[#D8D1C7] bg-white"
                            />
                          </div>
                          <input
                            type="text"
                            value={swatch.name}
                            onChange={(e) => {
                              const colors = [...editingProject.brandIdentity.colors];
                              colors[idx] = { ...colors[idx], name: e.target.value };
                              setEditingProject({
                                ...editingProject,
                                brandIdentity: { ...editingProject.brandIdentity, colors },
                              });
                            }}
                            placeholder="컬러명"
                            className="w-full px-2 py-1 text-xs border border-[#D8D1C7] bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-5 py-2.5 text-xs font-medium border border-[#D8D1C7] bg-white text-[#5C564E] cursor-pointer"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-7 py-2.5 text-xs font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors cursor-pointer"
                  >
                    변경 사항 저장하기
                  </button>
                </div>
              </form>
            )}

            {/* Inquiries Tab */}
            {activeTab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="bg-white border border-[#E5E0D8] py-16 text-center">
                    <p className="text-sm text-[#5C564E]">
                      아직 접수된 디자인 문의가 없습니다. CONTACT 페이지에서 문의를 테스트해 볼 수
                      있습니다.
                    </p>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="border border-[#E5E0D8] bg-white p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#756D63]">
                            <span className="font-mono-tabular">{inq.createdAt}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#8C6239] font-medium">{inq.service}</span>
                          </div>
                          <h4 className="text-base font-semibold text-[#171513] mt-1">
                            {inq.brandName} ({inq.name})
                          </h4>
                          <p className="text-xs text-[#5C564E] mt-1 font-mono-tabular">
                            {inq.contact} · {inq.email}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleInquiryStatusChange(
                                inq.id,
                                e.target.value as DesignInquiry['status']
                              )
                            }
                            className="px-3 py-1.5 text-xs border border-[#D8D1C7] bg-[#FAF8F5]"
                          >
                            <option value="신규">신규</option>
                            <option value="상담중">상담중</option>
                            <option value="완료">완료</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq.id)}
                            aria-label="문의 삭제"
                            className="p-2 border border-[#E5E0D8] text-[#8C2F1D] hover:bg-[#FDF4F2] cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5C564E]">
                        <span>예상 예산: {inq.budget}</span>
                        <span>희망 일정: {inq.timeline}</span>
                      </div>
                      <p className="text-sm text-[#3D3731] leading-relaxed bg-[#FAF8F5] p-4 border border-[#EFECE6]">
                        {inq.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
