import React, { useState } from 'react';
import { BrandApplicationItem, PortfolioProject } from '../types';

interface LogoGridDiagramProps {
  emblemType: PortfolioProject['logoDesign']['emblemType'];
  brandTitle: string;
}

export const LogoGridDiagram: React.FC<LogoGridDiagramProps> = ({ emblemType, brandTitle }) => {
  const [showGrid, setShowGrid] = useState(true);
  const [surface, setSurface] = useState<'light' | 'dark'>('light');

  const isDark = surface === 'dark';

  return (
    <div className="border border-[#E5E0D8] bg-[#FFFFFF]">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5E0D8] bg-[#FAF8F5]">
        <span className="text-xs font-medium text-[#5C564E]">
          Logo Construction &amp; Polarity Preview
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showGrid
                ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                : 'bg-white text-[#5C564E] border-[#D8D1C7] hover:text-[#171513]'
            }`}
          >
            {showGrid ? '그리드 숨기기' : '그리드 보기'}
          </button>
          <div className="flex items-center border border-[#D8D1C7] bg-white">
            <button
              type="button"
              onClick={() => setSurface('light')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isDark ? 'bg-[#EFECE6] text-[#171513]' : 'text-[#5C564E] hover:text-[#171513]'
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setSurface('dark')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isDark ? 'bg-[#171513] text-[#FAF8F5]' : 'text-[#5C564E] hover:text-[#171513]'
              }`}
            >
              Dark
            </button>
          </div>
        </div>
      </div>

      <div
        className={`relative flex flex-col items-center justify-center py-10 px-6 transition-colors duration-200 ${
          isDark ? 'bg-[#1A1614] text-[#EFECE6]' : 'bg-[#FAF8F5] text-[#171513]'
        }`}
      >
        {emblemType === 'luno' ? (
          <div
            className={`relative w-full max-w-[360px] h-[230px] border flex items-center justify-center p-6 overflow-hidden transition-colors duration-200 ${
              isDark ? 'bg-[#1F1A17] border-[#382F29]' : 'bg-white border-[#E5E0D8]'
            }`}
          >
            <img
              src="/assets/aistudio/______2d048c21.png"
              alt={`${brandTitle} 공식 브랜드 로고`}
              className="w-full h-full object-contain relative z-10"
            />
            {showGrid && (
              <svg
                viewBox="0 0 360 230"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
              >
                <g
                  stroke="#8C6239"
                  strokeOpacity="0.32"
                  strokeWidth="0.75"
                  strokeDasharray="3 3"
                  fill="none"
                >
                  <line x1="16" y1="115" x2="344" y2="115" />
                  <line x1="180" y1="16" x2="180" y2="214" />
                  <rect x="74" y="20" width="212" height="190" />
                  <circle cx="180" cy="84" r="56" />
                  <line x1="74" y1="158" x2="286" y2="158" />
                  <text
                    x="80"
                    y="33"
                    fill="#8C6239"
                    stroke="none"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    LUNO SIGNATURE GRID
                  </text>
                </g>
              </svg>
            )}
          </div>
        ) : (
        <svg
          viewBox="0 0 360 220"
          className="w-full max-w-[360px] h-auto"
          role="img"
          aria-label={`${brandTitle} 로고 구조 그리드`}
        >
          {showGrid && (
            <g
              stroke={isDark ? '#8C6239' : '#B8925A'}
              strokeOpacity={isDark ? 0.35 : 0.45}
              strokeWidth="0.75"
              strokeDasharray="3 3"
              fill="none"
            >
              <line x1="20" y1="110" x2="340" y2="110" />
              <line x1="180" y1="16" x2="180" y2="204" />
              <rect x="65" y="28" width="230" height="164" />
              <circle cx="180" cy="96" r="54" />
              <circle cx="195" cy="94" r="34" />
              <line x1="110" y1="28" x2="250" y2="192" />
              <line x1="250" y1="28" x2="110" y2="192" />
              <text
                x="72"
                y="42"
                fill={isDark ? '#C9A97A' : '#8C6239'}
                stroke="none"
                fontSize="8"
                fontFamily="monospace"
              >
                1 : 1.618 RATIO
              </text>
            </g>
          )}

          {emblemType === 'aurum' && (
            <g fill={isDark ? '#D4B07A' : '#262523'}>
              <path
                d="M180 46C167 60 162 76 167 90C172 103 188 103 193 90C198 76 193 60 180 46Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <path d="M180 54V96M180 68L171 60M180 78L189 70" stroke="currentColor" strokeWidth="1.6" />
              <text
                x="180"
                y="148"
                textAnchor="middle"
                fontFamily="Cormorant Garamond, serif"
                fontSize="26"
                fontWeight="600"
                letterSpacing="6"
              >
                AURUM
              </text>
              <text
                x="180"
                y="170"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="8.5"
                letterSpacing="3"
              >
                COFFEE ROASTERS
              </text>
            </g>
          )}

          {emblemType === 'aurora' && (
            <g fill={isDark ? '#EFECE6' : '#3A2E25'}>
              <circle
                cx="180"
                cy="74"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line x1="140" y1="74" x2="220" y2="74" stroke="currentColor" strokeWidth="0.9" />
              <text
                x="180"
                y="142"
                textAnchor="middle"
                fontFamily="Cormorant Garamond, serif"
                fontSize="28"
                fontWeight="500"
                letterSpacing="7"
              >
                AURORA
              </text>
              <text
                x="180"
                y="165"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="9"
                letterSpacing="2"
                opacity="0.78"
              >
                BOTANICAL SKINCARE
              </text>
            </g>
          )}

          {emblemType === 'flour' && (
            <g fill={isDark ? '#EFECE6' : '#2B2825'}>
              <text
                x="180"
                y="84"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
                letterSpacing="4"
              >
                THE
              </text>
              <text
                x="180"
                y="114"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="23"
                fontWeight="700"
                letterSpacing="2"
              >
                FLOUR &amp; STONE
              </text>
              <path
                d="M144 132Q180 144 216 132M152 142Q180 128 208 142"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              />
              <text
                x="180"
                y="166"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="9.5"
                letterSpacing="4"
              >
                BAKERY
              </text>
            </g>
          )}

          {emblemType === 'terra' && (
            <g fill={isDark ? '#EFECE6' : '#3D3934'}>
              <path
                d="M170 50H190L187 60C196 68 200 84 194 98C190 107 170 107 166 98C160 84 164 68 173 60L170 50Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path d="M164 82Q180 90 196 78" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <text
                x="180"
                y="148"
                textAnchor="middle"
                fontFamily="Cormorant Garamond, serif"
                fontSize="22"
                fontWeight="600"
                letterSpacing="4"
              >
                STUDIO TERRA
              </text>
              <text
                x="180"
                y="168"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="8.5"
                letterSpacing="3"
              >
                CERAMIC CRAFT
              </text>
            </g>
          )}

          {emblemType === 'custom' && (
            <g fill={isDark ? '#D4B07A' : '#171513'}>
              <circle cx="180" cy="88" r="28" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="180" cy="88" r="12" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <text
                x="180"
                y="156"
                textAnchor="middle"
                fontFamily="Cormorant Garamond, serif"
                fontSize="24"
                fontWeight="600"
                letterSpacing="5"
              >
                {brandTitle.toUpperCase()}
              </text>
            </g>
          )}
        </svg>
        )}
      </div>
    </div>
  );
};

interface BrandApplicationBoardProps {
  brandTitle: string;
  items: BrandApplicationItem[];
  primaryHex: string;
  accentHex: string;
}

export const BrandApplicationBoard: React.FC<BrandApplicationBoardProps> = ({
  brandTitle,
  items,
  primaryHex,
  accentHex,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item, idx) => (
        <div
          key={item.title}
          className="border border-[#E5E0D8] bg-[#FFFFFF] flex flex-col justify-between"
        >
          {/* Tactile Studio Mockup Graphic */}
          <div className="h-44 bg-[#F2EFE9] border-b border-[#E5E0D8] flex items-center justify-center p-6">
            {idx === 0 && (
              <div className="flex items-end gap-4">
                <div
                  className="w-16 h-24 rounded-b-xl border border-black/15 flex flex-col items-center justify-center shadow-sm p-1.5"
                  style={{ backgroundColor: primaryHex }}
                >
                  {brandTitle.toUpperCase() === 'LUNO' ? (
                    <img
                      src="/assets/aistudio/______2d048c21.png"
                      alt="LUNO 컵 로고"
                      className="w-11 h-11 object-contain"
                    />
                  ) : (
                    <>
                      <div
                        className="w-5 h-5 rounded-full border mb-1"
                        style={{ borderColor: accentHex }}
                      />
                      <span
                        className="font-display text-[9px] tracking-[0.2em]"
                        style={{ color: accentHex }}
                      >
                        {brandTitle.slice(0, 6).toUpperCase()}
                      </span>
                    </>
                  )}
                </div>
                <div className="w-14 h-16 rounded-b-2xl bg-[#FAF8F5] border border-[#D8D1C7] flex items-center justify-center p-1.5">
                  {brandTitle.toUpperCase() === 'LUNO' ? (
                    <img
                      src="/assets/aistudio/______2d048c21.png"
                      alt="LUNO 머그 로고"
                      className="w-9 h-9 object-contain"
                    />
                  ) : (
                    <span className="font-display text-[8px] tracking-[0.18em] text-[#171513]">
                      {brandTitle.slice(0, 6).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
            )}
            {idx === 1 && (
              <div className="relative flex flex-col items-center">
                <div className="w-10 h-5 border-2 border-b-0 border-[#8C6239] rounded-t-full" />
                <div
                  className="w-24 h-24 border border-black/15 flex flex-col items-center justify-center shadow-sm p-2"
                  style={{ backgroundColor: primaryHex }}
                >
                  {brandTitle.toUpperCase() === 'LUNO' ? (
                    <img
                      src="/assets/aistudio/______2d048c21.png"
                      alt="LUNO 쇼핑백 로고"
                      className="w-14 h-14 object-contain"
                    />
                  ) : (
                    <>
                      <span
                        className="font-display text-xs tracking-[0.22em]"
                        style={{ color: accentHex }}
                      >
                        {brandTitle.slice(0, 8).toUpperCase()}
                      </span>
                      <span className="text-[7px] tracking-widest text-white/60 mt-1">
                        STUDIO GOODS
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}
            {idx >= 2 && (
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full border flex items-center justify-center shadow-sm overflow-hidden p-2"
                  style={{
                    backgroundColor: brandTitle.toUpperCase() === 'LUNO' ? '#2B2118' : primaryHex,
                    borderColor: accentHex,
                  }}
                >
                  {brandTitle.toUpperCase() === 'LUNO' ? (
                    <img
                      src="/assets/aistudio/______2d048c21.png"
                      alt="LUNO 스티커 로고"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span
                      className="font-display text-[9px] tracking-[0.16em]"
                      style={{ color: accentHex }}
                    >
                      {brandTitle.slice(0, 5).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="w-24 h-14 bg-[#FAF8F5] border border-[#D8D1C7] p-2 flex flex-col justify-between">
                  {brandTitle.toUpperCase() === 'LUNO' ? (
                    <div className="flex items-center justify-between h-full">
                      <img
                        src="/assets/aistudio/______2d048c21.png"
                        alt="LUNO 명함"
                        className="h-9 w-9 object-contain"
                      />
                      <span className="text-[7px] text-[#5C564E] font-mono-tabular">LUNO SEAL</span>
                    </div>
                  ) : (
                    <>
                      <span className="font-display text-[10px] tracking-[0.15em] text-[#171513]">
                        {brandTitle.toUpperCase()}
                      </span>
                      <span className="text-[7px] text-[#5C564E] font-mono-tabular">
                        BRAND SEAL
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <span className="font-mono-tabular text-xs text-[#8C6239]">0{idx + 1}</span>
              <h4 className="text-base font-semibold text-[#171513] mt-1.5">{item.title}</h4>
              <p className="text-sm text-[#5C564E] leading-relaxed mt-2">{item.description}</p>
            </div>
            <p className="text-xs text-[#756D63] mt-4 pt-3 border-t border-[#EFECE6]">
              {item.spec}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
