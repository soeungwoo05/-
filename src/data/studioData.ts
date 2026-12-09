import { PortfolioProject, ServiceOffering } from '../types';

export const STUDIO_INFO = {
  brandName: 'LUNO',
  heroSloganKo: '당신의 브랜드에 특별한 이야기를 더합니다.',
  heroSloganEn: 'DESIGN THAT TELLS YOUR STORY.',
  heroSubEn: '브랜드의 이야기를 디자인으로 완성합니다.',
  aboutQuote:
    '브랜드가 가진 고유한 이야기를 발견하고, 그 이야기를 오래 기억할 수 있는 시각적 디자인으로 표현합니다.',
  designerName: '조성우',
  designerRole: 'Founder & Lead Brand Designer',
  designerImage: '',
  phone: '010-8779-6989',
  email: 'kcfo73@gmail.com',
  kakaoChannelId: '@lunodesign_studio',
  kakaoLink: 'https://pf.kakao.com/',
  instagram: '@luno.design',
  behance: 'behance.net/lunodesign',
  notefolio: 'notefolio.net/lunodesign',
  location: '서울시 성동구 연무장길 42, 3층 LUNO Studio',
  hours: '평일 10:00 – 18:00 (주말 및 공휴일 예약 상담)',
};

export const INITIAL_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'luno-01',
    slug: 'luno-specialty-coffee',
    title: 'LUNO',
    koreanTitle: '루노 스페셜티 커피 로스터스',
    subtitle: '초승달과 커피콩의 조형적 결합 및 원두 ‘O’ 워드마크로 완성한 브랜드',
    category: 'Brand Identity',
    year: '2026',
    client: 'LUNO Coffee Roasters',
    duration: '6 Weeks',
    featured: true,
    coverImage: '/src/assets/images/luno_custom_showcase_1796792529539.jpg',
    galleryImages: [
      '/assets/aistudio/______2d048c21.png',
      '/src/assets/images/luno_custom_showcase_1796792529539.jpg',
      '/src/assets/images/luno_applications_1796791788821.jpg',
    ],
    summary:
      '따뜻한 달빛 아래 고요한 휴식을 건네는 스페셜티 커피 브랜드 LUNO의 공식 심볼·워드마크 로고부터 컬러 시스템, 패키징, 굿즈 어플리케이션까지 통합 구축한 대표 프로젝트입니다.',
    challenge:
      '전문적이면서도 다정한 브랜드의 온도를 동시에 전달하기 위해, 초승달과 커피콩의 결합이라는 직관적인 심볼과 친근한 둥근 고딕 워드마크가 조화를 이루는 고유한 시그니처가 필요했습니다.',
    logoDesign: {
      concept:
        '부드러운 살구빛 초승달이 로스팅된 카라멜 브라운 커피콩을 포근하게 감싸 안은 메인 심볼을 중심으로, 하단 워드마크 ‘LUNO’의 마지막 ‘O’ 글자를 커피콩 모티프로 치환해 브랜드의 정체성을 한눈에 각인시켰습니다.',
      processSteps: [
        '브랜드 키워드 도출: 따뜻한 환대, 밤의 로스팅, 부드러운 여운',
        '초승달 곡률과 커피콩 음영 라인의 균형 스케치 및 비율 정교화',
        '둥근 산세리프 기반 커스텀 워드마크 및 ‘O’ 원두 심볼 변형 설계',
        '컵·쇼핑백·원두 파우치 등 다양한 매체 적용을 위한 단색/컬러 시안 검증',
      ],
      gridDescription:
        '초승달의 외곽 호와 커피콩의 45도 대각선 중심축을 일치시키고, 하단 워드마크의 끝단 라운드 처리로 심볼과 타이포그래피 간의 시각적 통일감을 완성했습니다.',
      emblemType: 'luno',
    },
    brandIdentity: {
      direction:
        '달빛의 온기를 머금은 루나 애프리콧(#F8B572)과 깊이 있게 볶아낸 로스티드 카라멜(#B37D3E)을 메인 컬러로 설정하고, 깨끗한 화이트 여백과 에스프레소 잉크로 전문성과 신뢰감을 더했습니다.',
      typography: {
        primary: 'LUNO Custom Rounded Wordmark',
        secondary: 'Plus Jakarta Sans & Noto Sans KR',
        note: '모서리가 부드럽게 정돈된 커스텀 워드마크로 친근한 브랜드 인상을 구축하고, 본문 및 패키징 안내에는 명료한 산세리프 서체를 적용했습니다.',
      },
      colors: [
        { name: 'Lunar Apricot', hex: '#F8B572', role: 'Crescent & Wordmark' },
        { name: 'Roasted Caramel', hex: '#B37D3E', role: 'Coffee Bean Core' },
        { name: 'Espresso Ink', hex: '#2B2118', role: 'Packaging & Contrast' },
        { name: 'Pure Paper', hex: '#FAF8F5', role: 'Clean Canvas Surface' },
      ],
      graphicMotif:
        '커피콩의 중심선 곡선과 초승달의 미세한 반달 하이라이트 라인을 패키징 씰(Seal)과 컵 슬리브 그래픽으로 확장해 일관된 브랜드 경험을 제공합니다.',
    },
    brandApplication: {
      overview:
        '매장 경험과 테이크아웃 동선 전반에서 고객이 브랜드의 손길을 느낄 수 있도록 컵, 쇼핑백, 원두 패키지, 실링 스티커 등 촉각적 소재 중심의 굿즈를 전개했습니다.',
      items: [
        {
          title: '테이크아웃 컵 & 세라믹 머그',
          description: '무광 블랙 2중 단열 컵 중앙에 골드 포일 심볼을 배치하고, 매장용 스톤웨어 머그에는 음각 스탬프로 고급스러운 촉감을 구현했습니다.',
          spec: '8oz / 12oz 이중지 · 무광 코팅 · 별색 1도 인쇄',
        },
        {
          title: '코튼 텍스처 쇼핑백',
          description: '두꺼운 250g 비도공 블랙 크라프트 용지에 엠보싱 금박 로고와 면 트위스트 손잡이를 매치해 선물용 패키지로도 손색없는 완성도를 높였습니다.',
          spec: '250g 블랙 색지 · 금박 유광 스탬핑 · 면 스트링',
        },
        {
          title: '원두 씰 스티커 & 명함',
          description: '원형 로고 스티커로 원두 파우치와 컵 리드를 봉인하여 위생적 신뢰감과 개봉의 즐거움을 동시에 전달합니다.',
          spec: '45mm 원형 모조지 스티커 · 400g 코튼 명함',
        },
      ],
    },
    deliverables: [
      '심볼 & 워드마크 로고 시스템',
      '브랜드 가이드라인 북 (42p)',
      '원두 패키지 & 250g 파우치',
      '테이크아웃 컵·쇼핑백·스티커 굿즈 6종',
    ],
    outcome: '브랜드 론칭 3개월 만에 시그니처 원두 선물세트 초도 물량 완판 및 B2B 카페 납품 문의 210% 증가',
  },
  {
    id: 'aurum-02',
    slug: 'aurum-coffee-roasters',
    title: 'AURUM',
    koreanTitle: '오럼 커피 로스터스',
    subtitle: '단일 산지 원두의 가치를 황금빛 씰로 봉인한 로스터리 패키지',
    category: 'Package Design',
    year: '2026',
    client: 'Aurum Specialty Coffee',
    duration: '5 Weeks',
    featured: true,
    coverImage: '/src/assets/images/luno_applications_1796791788821.jpg',
    galleryImages: ['/src/assets/images/luno_applications_1796791788821.jpg'],
    summary:
      '싱글 오리진 원두의 산지별 스토리를 정갈한 타이포그래피와 왁스 실링 모티프로 풀어낸 로스터리 패키지 및 어플리케이션 프로젝트입니다.',
    challenge:
      '원두 품종과 로스팅 포인트가 다양해짐에 따라 라벨 교체만으로도 유연하게 대응할 수 있는 모듈형 패키지 구조가 필요했습니다.',
    logoDesign: {
      concept:
        '커피 열매의 단면과 왕관의 정점을 결합한 미니멀 심볼을 제작하고, 고전적인 세리프 워드마크와 결합해 장인정신이 느껴지는 엠블럼을 완성했습니다.',
      processSteps: [
        '싱글 오리진 고객층 리서치 및 선반 가시성 분석',
        '파우치 중앙 실링 라벨 구조 설계',
        '엠블럼 단색 박 인쇄 테스트 및 가독성 검증',
      ],
      gridDescription:
        '수직 대칭축을 중심으로 잎맥 형태의 3분할 곡선을 배치해 인장(Seal) 형태로 축소해도 선명하게 인식되도록 설계했습니다.',
      emblemType: 'aurum',
    },
    brandIdentity: {
      direction:
        '미표백 린넨 크림 컬러와 차콜 블랙의 단정한 대비 위에 골드 왁스 실링 포인트를 더해 절제된 럭셔리를 구현했습니다.',
      typography: {
        primary: 'Cormorant Garamond Medium',
        secondary: 'Plus Jakarta Sans Regular',
        note: '원두 원산지 정보와 중량 표기에 명확한 위계 구조를 부여해 매장 진열 시 정보 전달력을 높였습니다.',
      },
      colors: [
        { name: 'Charcoal Roast', hex: '#262523', role: 'Shopping Bag & Seal Band' },
        { name: 'Unbleached Linen', hex: '#EDE8DF', role: 'Coffee Pouch Base' },
        { name: 'Aurum Brass', hex: '#B4945B', role: 'Foil & Wax Seal' },
        { name: 'Stone Ash', hex: '#78716A', role: 'Secondary Metadata' },
      ],
      graphicMotif:
        '쇼핑백 외곽을 두르는 미세한 헤어라인 보더와 수직 봉인 라벨이 전 라인업의 통일된 시각적 질서를 만듭니다.',
    },
    brandApplication: {
      overview:
        '매장 내 원두 디스플레이와 테이크아웃 패키징이 하나의 전시 오브제처럼 어우러지도록 제작했습니다.',
      items: [
        {
          title: '250g 린넨 텍스처 원두 파우치',
          description: '교체 가능한 상단 블랙 밴드와 골드 씰 스티커로 소량 로스팅 원두에도 즉시 적용 가능한 패키지 시스템을 구축했습니다.',
          spec: '아로마 밸브 내장 파우치 · 무광 코팅 라벨',
        },
        {
          title: '헤어라인 프레임 쇼핑백',
          description: '차콜 바탕 위 0.4pt 골드 라인 프레임으로 프리미엄 기프트 경험을 극대화했습니다.',
          spec: '무광 라미네이팅 · 금박 인쇄',
        },
      ],
    },
    deliverables: [
      '패키지 구조 및 라벨 시스템',
      '모듈형 원두 파우치 4종',
      '기프트 쇼핑백 & 테이스팅 카드',
    ],
    outcome: '온라인 자사몰 선물세트 객단가 38% 상승 및 오프라인 팝업스토어 패키지 호평',
  },
  {
    id: 'aurora-03',
    slug: 'aurora-botanical-skincare',
    title: 'AURORA',
    koreanTitle: '오로라 보태니컬 스킨케어',
    subtitle: '자연 원료의 순수함을 절제된 여백과 코튼 지류로 담은 클린 뷰티',
    category: 'Brand Identity',
    year: '2025',
    client: 'Aurora Lab Co.',
    duration: '5 Weeks',
    featured: true,
    coverImage: '/src/assets/images/project_sola_skincare_1796791788699.jpg',
    galleryImages: ['/src/assets/images/project_sola_skincare_1796791788699.jpg'],
    summary:
      '식물성 에센셜 오일 기반의 비건 스킨케어 브랜드 AURORA의 워드마크 로고, 유리 용기 라벨 및 친환경 단상자 패키지를 디자인했습니다.',
    challenge:
      '화려한 그래픽 대신 원료의 정직함과 피부에 닿는 편안한 신뢰감을 전달할 수 있는 고요하고 단단한 타이포그래피 중심의 브랜딩이 요구되었습니다.',
    logoDesign: {
      concept:
        '새벽빛이 스며드는 찰나의 우아한 긴장감을 세리프 획의 미세한 굵기 대비에 담아, 별도의 아이콘 없이도 브랜드명이 곧 상징이 되는 워드마크를 설계했습니다.',
      processSteps: [
        '클린 뷰티 카테고리 포지셔닝 및 타깃 인터뷰',
        '커스텀 세리프 자간(Kerning) 및 획 끝 곡률 미세 조정',
        '엠보스 용지 인쇄 시 잉크 번짐을 방지하는 트랩 설계',
      ],
      gridDescription:
        '대문자 A-U-R-O-R-A의 균등한 시각적 리듬을 위해 광학 자간 보정을 거쳐 라벨 소형 인쇄에서도 흐트러지지 않습니다.',
      emblemType: 'aurora',
    },
    brandIdentity: {
      direction:
        '앰버 글라스와 표백하지 않은 웜 아이보리 코튼 페이퍼의 물성을 그대로 살려, 불필요한 코팅을 배제한 촉각 중심의 아이덴티티를 정립했습니다.',
      typography: {
        primary: 'Cormorant Garamond Regular',
        secondary: 'Noto Serif KR & Plus Jakarta Sans',
        note: '전성분 및 사용 안내 문구를 단정한 정렬 그리드로 배치해 약국·에디토리얼 숍 진열 시 신뢰감을 높입니다.',
      },
      colors: [
        { name: 'Cotton Cream', hex: '#F3EFE6', role: 'Primary Box & Label' },
        { name: 'Botanical Bark', hex: '#3A2E25', role: 'Ink & Typography' },
        { name: 'Amber Apothecary', hex: '#7A4E28', role: 'Bottle Accent' },
        { name: 'Eucalyptus Mist', hex: '#737F72', role: 'Line Accent' },
      ],
      graphicMotif:
        '여백 비율(60% 이상 비움)과 얇은 수평 구분선만으로 정보의 위계를 나누는 미니멀 그리드 시스템을 적용했습니다.',
    },
    brandApplication: {
      overview:
        '제품 본품과 단상자, 리플릿까지 모두 콩기름 잉크와 FSC 인증 지류를 기준으로 실물 적용 사양을 정교화했습니다.',
      items: [
        {
          title: '30ml 앰버 글라스 세럼 라벨',
          description: '유분기에 강한 내수성 코튼 라벨지 위에 매트 블랙 잉크로 선명한 가독성을 확보했습니다.',
          spec: '방수 코튼 라벨 · 콩기름 잉크 인쇄',
        },
        {
          title: '친환경 엠보스 단상자',
          description: '비닐 라미네이팅 없이 지류 고유의 질감을 살린 350g FSC 인증 펄프 단상자를 제작했습니다.',
          spec: '350g 비도공 코튼지 · 형압 후가공',
        },
      ],
    },
    deliverables: [
      '워드마크 로고 디자인',
      '스킨케어 5종 용기 라벨 & 단상자',
      '성분 리플릿 & 친환경 배송 박스',
    ],
    outcome: '국내 편집숍 12개 지점 동시 입점 및 초기 펀딩 목표액 640% 달성',
  },
  {
    id: 'flour-04',
    slug: 'flour-and-stone-bakery',
    title: 'FLOUR & STONE',
    koreanTitle: '플라워 앤 스톤 베이커리',
    subtitle: '천연 발효종의 따뜻한 온기와 장인의 밀 이삭을 담은 베이커리 브랜딩',
    category: 'Logo Design',
    year: '2025',
    client: 'The Flour & Stone Bakery',
    duration: '4 Weeks',
    featured: false,
    coverImage: '/src/assets/images/project_onda_bakery_1796791788979.jpg',
    galleryImages: ['/src/assets/images/project_onda_bakery_1796791788979.jpg'],
    summary:
      '매일 아침 스톤 오븐에서 구워내는 아티장 사워도우 베이커리의 로고, 린넨 브레드 백, 크라프트 슬리브 및 매장 메뉴판을 디자인했습니다.',
    challenge:
      '동네 주민들에게 친근하면서도 정통 유럽식 사워도우 전문점으로서의 전문성과 신뢰감이 느껴지는 시각 언어가 필요했습니다.',
    logoDesign: {
      concept:
        '단단한 고딕 활자 로고타입 아래 교차하는 두 줄기의 밀 이삭 일러스트를 결합해, 천연 발효 빵의 정직한 재료와 손맛을 직관적으로 표현했습니다.',
      processSteps: [
        '베이커리 공방 현장 방문 및 제빵 과정 관찰',
        '린넨 자수 및 고무 스탬프 날인이 가능한 선 두께 최적화',
        '원형·사각·가로형 3가지 로고 락업 개발',
      ],
      gridDescription:
        '거친 패브릭과 크라프트 지류 위에서도 뭉개지지 않도록 일러스트 선 간격을 최소 1.2pt 이상으로 확보했습니다.',
      emblemType: 'flour',
    },
    brandIdentity: {
      direction:
        '표백하지 않은 생지 린넨, 크라프트 페이퍼, 짙은 월넛 우드 톤과 어우러지는 먹색(Charcoal Ink)을 중심으로 자연스러운 생활 감도를 설계했습니다.',
      typography: {
        primary: 'Plus Jakarta Sans Bold',
        secondary: 'Noto Sans KR Medium',
        note: '손으로 쓴 듯한 친근함과 정갈한 메뉴판 정보 구조가 균형을 이루도록 설계했습니다.',
      },
      colors: [
        { name: 'Oven Charcoal', hex: '#2B2825', role: 'Stamp & Print Ink' },
        { name: 'Raw Linen', hex: '#E6DFD3', role: 'Bread Pouch Fabric' },
        { name: 'Kraft Wheat', hex: '#B89D7A', role: 'Sleeve & Tag' },
        { name: 'Walnut Crust', hex: '#4B3627', role: 'Interior Tone' },
      ],
      graphicMotif:
        '수확한 밀 이삭의 리듬감 있는 라인 일러스트를 패키지 태그, 메뉴판 모서리, 냅킨 스탬프에 일관되게 활용했습니다.',
    },
    brandApplication: {
      overview:
        '재사용 가능한 린넨 빵 주머니와 소량 생산에 적합한 스탬프 기반 크라프트 패키지로 실용성과 감성을 모두 잡았습니다.',
      items: [
        {
          title: '린넨 사워도우 브레드 백',
          description: '빵의 수분을 지켜주는 통기성 좋은 천연 린넨 파우치에 실크스크린 인쇄로 로고를 선명하게 새겼습니다.',
          spec: '천연 린넨 100% · 실크스크린 1도 인쇄',
        },
        {
          title: '크라프트 태그 & 데일리 메뉴판',
          description: '계절마다 바뀌는 빵 라인업을 쉽게 인쇄해 교체할 수 있는 매트 화이트 데일리 메뉴 시트를 제작했습니다.',
          spec: '크라프트 300g 태그 · 마끈 결속',
        },
      ],
    },
    deliverables: [
      '메인 엠블럼 & 서브 로고 3종',
      '린넨 브레드 백 & 크라프트 태그',
      '데일리 메뉴판 & 스탬프 킷',
    ],
    outcome: '재방문 고객의 린넨 백 지참률 45% 달성 및 지역 로컬 맛집 브랜드 인지도 확립',
  },
  {
    id: 'terra-05',
    slug: 'studio-terra-ceramics',
    title: 'STUDIO TERRA',
    koreanTitle: '스튜디오 테라 세라믹',
    subtitle: '흙과 유약의 고요한 물성을 형압으로 새긴 공예 도자기 브랜딩',
    category: 'Package Design',
    year: '2025',
    client: 'Studio Terra Craft',
    duration: '5 Weeks',
    featured: false,
    coverImage: '/src/assets/images/project_mori_ceramics_1796791790051.jpg',
    galleryImages: ['/src/assets/images/project_mori_ceramics_1796791790051.jpg'],
    summary:
      '수작업 도자기 작품을 선보이는 공예 스튜디오 TERRA의 심볼 로고, 린넨 리본 싸바리 기프트 박스 및 전시 룩북 디자인을 진행했습니다.',
    challenge:
      '작품 하나하나의 고유한 형태와 질감을 해치지 않으면서도 갤러리 수준의 소장 가치를 전달하는 패키지가 필요했습니다.',
    logoDesign: {
      concept:
        '도자기 화병의 실루엣 안에 유약이 흐르는 부드러운 곡선을 담아, 공예가의 손길이 닿은 듯한 온화한 심볼을 완성했습니다.',
      processSteps: [
        '도예 공방 가마 소성 과정 및 흙 색상 채집',
        '화병 실루엣 기반의 음각 형압(Blind Deboss) 심볼 개발',
        '도자기 바닥면 도장(낙관)용 8mm 초소형 버전 별도 제작',
      ],
      gridDescription:
        '좌우 비대칭 유약 곡선이 주는 자연스러운 여백을 원형 화병 윤곽이 안정적으로 감싸는 구조입니다.',
      emblemType: 'terra',
    },
    brandIdentity: {
      direction:
        '잉크 인쇄를 최소화하고 종이 위에 빛과 그림자로만 로고가 드러나는 무인쇄 형압(Blind Debossing) 기법을 핵심 아이덴티티로 채택했습니다.',
      typography: {
        primary: 'Cormorant Garamond Regular',
        secondary: 'Noto Serif KR Regular',
        note: '전시 도록과 작품 보증서에 어울리는 고전적이고 차분한 세리프 서체를 중심으로 구성했습니다.',
      },
      colors: [
        { name: 'Kiln Sand', hex: '#D6CBB8', role: 'Rigid Gift Box' },
        { name: 'Raw Clay', hex: '#EFECE6', role: 'Lookbook Cover' },
        { name: 'Stone Charcoal', hex: '#3D3934', role: 'Typography & Stamp' },
        { name: 'Linen Thread', hex: '#B8AD99', role: 'Ribbon & Binding' },
      ],
      graphicMotif:
        '거친 올이 살아있는 천연 린넨 리본과 직물 질감 지류의 조합이 브랜드만의 고요한 촉각 시그니처를 형성합니다.',
    },
    brandApplication: {
      overview:
        '깨지기 쉬운 도자기를 안전하게 보호하면서도 개봉 시 갤러리 선물을 받는 듯한 의식적 경험을 설계했습니다.',
      items: [
        {
          title: '형압 싸바리 기프트 박스',
          description: '모래빛 질감의 패브릭 지류 위에 무색 형압으로 심볼을 새기고 올이 풀린 듯한 내추럴 린넨 리본을 둘렀습니다.',
          spec: '1200g 합지 싸바리 · 무색 음각 형압',
        },
        {
          title: '전시 컬렉션 룩북',
          description: '작품의 제작 연도와 흙의 산지를 기록한 패브릭 하드커버 도록을 함께 제작했습니다.',
          spec: '패브릭 양장 제본 · 미색 모조지 120g',
        },
      ],
    },
    deliverables: [
      '심볼 & 낙관용 스탬프 로고',
      '형압 기프트 박스 & 린넨 리본 사양',
      '작품 보증서 & 전시 룩북',
    ],
    outcome: '백화점 공예 팝업 전시 VIP 기프트 패키지 전량 수주 및 브랜드 단독 전시 성공적 마무리',
  },
];

export const STUDIO_SERVICES: ServiceOffering[] = [
  {
    id: 'service-logo',
    number: '01',
    title: 'Logo Design',
    koreanTitle: '로고 디자인',
    tagline: '브랜드의 첫인상과 본질을 하나의 상징으로 응축합니다.',
    description:
      '예비 창업자와 개인 브랜드를 위해 시장에서 오래 살아남는 고유한 심볼과 워드마크를 설계합니다. 유행을 쫓기보다 브랜드의 업종, 타깃, 추구하는 온도에 맞춘 단단한 조형미를 제안합니다.',
    duration: '예상 소요 기간: 2 – 3주',
    idealFor: '초기 창업 준비자 · 개인 브랜드 · 스튜디오 리뉴얼',
    deliverables: [
      '브랜드 키워드 분석 및 방향성 브리프 정리',
      '초기 로고 시안 3종 제안 (컨셉 스토리 포함)',
      '선택 시안 정교화 및 수정 (최대 3회)',
      '컬러·흑백·단색 및 가로·세로형 베리에이션',
      '로고 그리드 및 최소 여백 사용 가이드 (PDF)',
      '인쇄·웹용 원본 파일 일체 (AI, EPS, SVG, PNG)',
    ],
    process: [
      { step: '01', title: '브랜드 인터뷰 & 리서치', detail: '서면 질문지와 1:1 화상/유선 미팅으로 브랜드의 핵심 가치를 파악합니다.' },
      { step: '02', title: '3가지 시안 제안', detail: '서로 다른 시각적 접근을 담은 3개의 로고 컨셉과 실제 적용 목업을 공유합니다.' },
      { step: '03', title: '디테일 고도화', detail: '선정된 시안의 비율, 자간, 소형 출력 가독성을 정밀하게 다듬습니다.' },
      { step: '04', title: '가이드 및 원본 납품', detail: '바로 실무에 투입할 수 있는 모든 확장자 파일과 사용 가이드를 전달합니다.' },
    ],
  },
  {
    id: 'service-identity',
    number: '02',
    title: 'Brand Identity',
    koreanTitle: '브랜드 아이덴티티',
    tagline: '로고에서 시작해 고객이 만나는 모든 접점을 일관되게 설계합니다.',
    description:
      '단순히 로고 하나에 그치지 않고 브랜드의 컬러, 전용 서체 체계, 그래픽 패턴, 명함·스티커·쇼핑백 등 실물 어플리케이션까지 하나로 연결되는 완성형 브랜드 시스템을 구축합니다.',
    duration: '예상 소요 기간: 4 – 6주',
    idealFor: 'F&B·카페 창업 · 라이프스타일 브랜드 · D2C 커머스',
    deliverables: [
      'Logo Design 전 구성 항목 포함',
      '전용 컬러 팔레트 (RGB / CMYK / Pantone 기준)',
      '국·영문 타이포그래피 위계 시스템',
      '브랜드 그래픽 모티프 & 패턴 시스템',
      '실물 어플리케이션 디자인 5종 (명함, 봉투, 스티커, 컵/쇼핑백 등 택5)',
      '종합 브랜드 아이덴티티 가이드북 (PDF)',
    ],
    process: [
      { step: '01', title: '브랜드 진단 및 전략', detail: '경쟁사 분석과 타깃 페르소나 정의를 통해 시각적 차별화 포인트를 설정합니다.' },
      { step: '02', title: '로고 & 핵심 비주얼', detail: '브랜드의 구심점이 되는 로고와 무드보드, 컬러/서체 시스템을 정립합니다.' },
      { step: '03', title: '그래픽 시스템 확장', detail: '패턴, 아이콘, 레이아웃 그리드 등 다양한 매체에 쓸 시각 도구를 개발합니다.' },
      { step: '04', title: '어플리케이션 제작', detail: '인쇄 지류와 후가공 사양을 고려해 실제 굿즈 및 스테이셔너리를 디자인합니다.' },
      { step: '05', title: '최종 가이드북 납품', detail: '인쇄소 전달용 칼선·후가공 데이터와 통합 브랜드 가이드북을 납품합니다.' },
    ],
  },
  {
    id: 'service-package',
    number: '03',
    title: 'Package Design',
    koreanTitle: '패키지 디자인',
    tagline: '손에 쥐고 개봉하는 순간까지 브랜드의 품격을 전합니다.',
    description:
      '제품의 성격을 가장 잘 드러내는 지류, 용기, 후가공을 함께 고민합니다. 진열대에서의 주목도는 물론 언박싱 경험까지 세심하게 설계해 구매 전환과 브랜드 팬덤을 만듭니다.',
    duration: '예상 소요 기간: 3 – 5주',
    idealFor: '뷰티·식품·로스터리·공예 제품 론칭 브랜드',
    deliverables: [
      '제품군 분석 및 패키지 지기구조·재질 컨설팅',
      '패키지 그래픽 시안 2종 제안 (3D 목업 포함)',
      '인쇄 후가공(금박·형압·별색) 및 재질 스펙 지정',
      '시리즈 확장용 모듈 라벨/단상자 템플릿',
      '인쇄소 출고용 완결 데이터 (칼선 및 도수 분리 AI)',
    ],
    process: [
      { step: '01', title: '제품 & 유통 채널 분석', detail: '온·오프라인 판매 환경과 제품 규격, 예산에 맞는 최적의 포장 형태를 제안합니다.' },
      { step: '02', title: '디자인 시안 & 목업', detail: '실제 입체 형태를 가늠할 수 있는 시안과 지류 샘플 매칭을 진행합니다.' },
      { step: '03', title: '인쇄 사양 및 표기 검수', detail: '법적 필수 표기사항, 바코드, 별색 및 박 가공 영역을 오차 없이 검수합니다.' },
      { step: '04', title: '인쇄용 데이터 납품', detail: '인쇄소 제작 공정에 바로 투입 가능한 최종 칼선 및 판본 데이터를 제공합니다.' },
    ],
  },
];

export const ABOUT_CAPABILITIES = [
  {
    number: '01',
    title: 'Logo & Symbol Craft',
    description: '기하학적 그리드와 광학 보정을 거쳐 어떤 크기에서도 선명하게 살아 숨 쉬는 로고를 제작합니다.',
  },
  {
    number: '02',
    title: 'Brand Identity System',
    description: '컬러, 타이포그래피, 그래픽 모티프가 유기적으로 작동해 브랜드가 자생적으로 확장할 수 있는 규칙을 만듭니다.',
  },
  {
    number: '03',
    title: 'Tactile Packaging & Print',
    description: '종이의 결, 박과 형압의 깊이감, 인쇄 잉크의 발색까지 실물 제작 공정에 대한 깊은 이해로 완성도를 높입니다.',
  },
  {
    number: '04',
    title: '1:1 Direct Collaboration',
    description: '외주 하청 없이 상담부터 최종 납품까지 대표 디자이너가 직접 소통하며 브랜드의 미세한 뉘앙스를 지켜냅니다.',
  },
];

export const STUDIO_TOOLS = [
  { name: 'Adobe Illustrator', role: '벡터 로고 & 기하학적 그리드 설계' },
  { name: 'Adobe InDesign', role: '브랜드 가이드북 & 에디토리얼 편집' },
  { name: 'Adobe Photoshop', role: '질감 보정 & 실사 패키지 목업' },
  { name: 'Figma', role: '디지털 브랜드 시스템 & UI 가이드' },
  { name: 'Blender 3D', role: '제품 패키지 입체 렌더링 시뮬레이션' },
  { name: 'Print & Paper Spec', role: '특수지·별색·금박·형압 인쇄 감리' },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      '막연했던 카페 콘셉트를 첫 미팅 만에 "달과 원두"라는 상징으로 정리해 주셨습니다. 매장 오픈 후 손님들이 컵과 쇼핑백 디자인을 먼저 사진 찍어 공유할 만큼 브랜드의 가장 큰 자산이 되었습니다.',
    author: '강민준 대표',
    role: 'Founder',
    company: 'LUNO Coffee Roasters',
    metric: 'B2B 원두 납품 문의 210% 증가',
  },
  {
    quote:
      '스킨케어 제품 특성상 성분 표기와 여백의 균형이 중요했는데, 인쇄 지류 추천부터 형압 감리까지 꼼꼼히 챙겨주셔서 첫 펀딩부터 목표치를 크게 웃도는 신뢰를 얻을 수 있었습니다.',
    author: '박지현 디렉터',
    role: 'Brand Director',
    company: 'Aurora Lab Co.',
    metric: '초기 펀딩 목표액 640% 달성',
  },
];
