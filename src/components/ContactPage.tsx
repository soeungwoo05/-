import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { DesignInquiry } from '../types';

interface ContactPageProps {
  preselectedService?: string;
  preselectedMessage?: string;
  onSubmitInquiry: (inquiry: DesignInquiry) => void;
}

const SERVICE_OPTIONS = [
  'Logo Design (로고 디자인)',
  'Brand Identity (브랜드 아이덴티티)',
  'Package Design (패키지 디자인)',
  '기타 브랜딩 / 리뉴얼 상담',
];

const BUDGET_OPTIONS = [
  '100만원 미만',
  '100만원 – 250만원',
  '250만원 – 500만원',
  '500만원 이상 / 협의',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedService,
  preselectedMessage,
  onSubmitInquiry,
}) => {
  const [name, setName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[1]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState(preselectedMessage || '');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showKakaoGuide, setShowKakaoGuide] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedMessage) {
      setMessage(preselectedMessage);
    }
  }, [preselectedMessage]);

  const handleCopy = (label: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('성함, 연락처, 이메일, 프로젝트 내용을 모두 입력해 주세요.');
      return;
    }

    const newInquiry: DesignInquiry = {
      id: `inq-${Date.now()}`,
      createdAt: new Date().toLocaleString('ko-KR'),
      name: name.trim(),
      brandName: brandName.trim() || '미정 / 예비 브랜드',
      contact: contact.trim(),
      email: email.trim(),
      service,
      budget,
      timeline: timeline.trim() || '협의 희망',
      message: message.trim(),
      status: '신규',
    };

    onSubmitInquiry(newInquiry);
    setErrorMsg('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setBrandName('');
    setContact('');
    setEmail('');
    setTimeline('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
      {/* Header */}
      <section className="pb-14 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium tracking-[0.18em] text-[#8C6239]">CONTACT</p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold text-[#171513] mt-3">
          당신의 브랜드 이야기를 들려주세요.
        </h1>
        <p className="text-base text-[#5C564E] leading-relaxed mt-4 max-w-2xl">
          아직 구체적인 방향이 정리되지 않으셨어도 괜찮습니다. 현재 고민 중인 브랜드의 성격과
          목표를 남겨주시면 대표 디자이너가 직접 검토 후 영업일 기준 24시간 내에 답변드립니다.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-7 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
                DIRECT CHANNELS
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#171513] mt-1">
                직접 상담 및 연락처
              </h2>
            </div>

            <div className="space-y-5 divide-y divide-[#EFECE6]">
              {/* Phone */}
              <div className="pt-1 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-[#8C6239] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#756D63]">문의 전화번호</p>
                    <a
                      href={`tel:${STUDIO_INFO.phone}`}
                      className="text-base font-semibold text-[#171513] font-mono-tabular hover:text-[#8C6239]"
                    >
                      {STUDIO_INFO.phone}
                    </a>
                    <p className="text-xs text-[#756D63] mt-1">{STUDIO_INFO.hours}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', STUDIO_INFO.phone)}
                  className="text-xs text-[#5C564E] hover:text-[#171513] inline-flex items-center gap-1 py-1 px-2 border border-[#E5E0D8] cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedField === 'phone' ? '복사됨' : '복사'}</span>
                </button>
              </div>

              {/* Email */}
              <div className="pt-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-[#8C6239] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#756D63]">이메일 주소</p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="text-base font-semibold text-[#171513] hover:text-[#8C6239]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                    <p className="text-xs text-[#756D63] mt-1">
                      참고 이미지나 기획안 첨부 시 메일 발송 가능
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', STUDIO_INFO.email)}
                  className="text-xs text-[#5C564E] hover:text-[#171513] inline-flex items-center gap-1 py-1 px-2 border border-[#E5E0D8] cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedField === 'email' ? '복사됨' : '복사'}</span>
                </button>
              </div>

              {/* KakaoTalk Consultation */}
              <div className="pt-5">
                <div className="flex items-start gap-3">
                  <MessageCircle size={18} className="text-[#8C6239] mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-[#756D63]">카카오톡 1:1 실시간 상담</p>
                    <p className="text-sm font-medium text-[#171513] mt-0.5">
                      카카오톡 채널 {STUDIO_INFO.kakaoChannelId}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowKakaoGuide((prev) => !prev)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors cursor-pointer"
                      >
                        <span>카카오톡 상담 연결하기</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy('kakao', STUDIO_INFO.kakaoChannelId)}
                        className="px-3 py-2 text-xs border border-[#E5E0D8] text-[#5C564E] hover:text-[#171513] cursor-pointer"
                      >
                        {copiedField === 'kakao' ? '채널 ID 복사됨' : '채널 ID 복사'}
                      </button>
                    </div>
                    {showKakaoGuide && (
                      <div className="mt-3 p-3.5 bg-[#FAF8F5] border border-[#E5E0D8] text-xs text-[#5C564E] leading-relaxed">
                        카카오톡 상단 검색창에서{' '}
                        <span className="font-semibold text-[#171513]">
                          LUNO DESIGN ({STUDIO_INFO.kakaoChannelId})
                        </span>
                        을 검색해 채널 추가 후 대화를 시작해 주세요. 평일 10:00–18:00 내 빠른
                        응답을 드립니다.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SNS & Portfolio Channels */}
          <div className="border border-[#E5E0D8] bg-[#F2EFE9] p-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
              SNS &amp; PORTFOLIO CHANNELS
            </p>
            <div className="mt-4 divide-y divide-[#DED8CE]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="py-3 flex items-center justify-between text-sm text-[#171513] hover:text-[#8C6239] transition-colors"
              >
                <span>Instagram · {STUDIO_INFO.instagram}</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.behance.net"
                target="_blank"
                rel="noreferrer"
                className="py-3 flex items-center justify-between text-sm text-[#171513] hover:text-[#8C6239] transition-colors"
              >
                <span>Behance · {STUDIO_INFO.behance}</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="https://notefolio.net"
                target="_blank"
                rel="noreferrer"
                className="py-3 flex items-center justify-between text-sm text-[#171513] hover:text-[#8C6239] transition-colors"
              >
                <span>Notefolio · {STUDIO_INFO.notefolio}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Design Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="border border-[#E5E0D8] bg-[#FFFFFF] p-7 md:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 mx-auto border border-[#8C6239] bg-[#FAF8F5] flex items-center justify-center text-[#8C6239]">
                  <Check size={22} />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#171513]">
                  디자인 문의가 정상적으로 접수되었습니다.
                </h2>
                <p className="text-sm text-[#5C564E] max-w-md mx-auto leading-relaxed">
                  남겨주신 <span className="font-semibold text-[#171513]">{brandName || name}</span>
                  의 프로젝트 내용을 꼼꼼히 검토한 후, 기재하신 연락처({contact}) 및 이메일로
                  영업일 24시간 내에 회신드리겠습니다.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 text-xs font-medium border border-[#171513] text-[#171513] hover:bg-[#EFECE6] cursor-pointer"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6239]">
                    PROJECT INQUIRY FORM
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#171513] mt-1">
                    디자인 의뢰서 작성
                  </h2>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#FDF4F2] border border-[#C25E4A] text-xs font-medium text-[#8C2F1D]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      성함 / 담당자명 <span className="text-[#8C6239]">*</span>
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="예: 홍길동"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-brand"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      브랜드명 또는 예정 상호명
                    </label>
                    <input
                      id="inq-brand"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="예: 루노 커피 로스터스 (미정 시 공란)"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      연락처 <span className="text-[#8C6239]">*</span>
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      이메일 주소 <span className="text-[#8C6239]">*</span>
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@brand.kr"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-service"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      희망 서비스
                    </label>
                    <select
                      id="inq-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-budget"
                      className="block text-xs font-medium text-[#3D3731] mb-1.5"
                    >
                      예상 예산 범위
                    </label>
                    <select
                      id="inq-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-timeline"
                    className="block text-xs font-medium text-[#3D3731] mb-1.5"
                  >
                    희망 완료 일정 / 오픈 목표일
                  </label>
                  <input
                    id="inq-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="예: 다음 달 말 매장 오픈 예정 / 일정 조율 가능"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-medium text-[#3D3731] mb-1.5"
                  >
                    브랜드 소개 및 문의 내용 <span className="text-[#8C6239]">*</span>
                  </label>
                  <textarea
                    id="inq-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="브랜드의 업종, 추구하는 분위기, 참고하고 싶은 LUNO DESIGN 포트폴리오가 있다면 자유롭게 작성해 주세요."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D8D1C7] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#8C6239] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#756D63]">
                    접수된 정보는 디자인 상담 목적 외에 사용되지 않습니다.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium bg-[#171513] text-[#FAF8F5] hover:bg-[#8C6239] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>디자인 문의 접수하기</span>
                    <Send size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
