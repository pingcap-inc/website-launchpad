/**
 * Header, mega menu, footer and hello bar text for pages that are not in
 * English. Today only Korean (the /ko/pricing/ page) uses it.
 *
 * The menu data stays written once, in English, in Header.tsx, HeaderMenus.tsx,
 * Footer.tsx and HelloBar.tsx. A Korean page renders it through `navText`
 * (English text → Korean) and `navHref` (www.pingcap.com links → their /ko/
 * copies). So when a menu item is added or renamed in English, add its Korean
 * text here too; until then it shows in English on Korean pages.
 *
 * The WordPress site's own Korean menu (TranslatePress) is machine-translated
 * and has errors (e.g. AI → 일체 포함, TiDB Cloud Lake → TiDB Cloud 호수), so it
 * is not copied verbatim. Product names stay in English, as on the pricing page.
 */

export type NavLocale = 'en' | 'ko'

const KO: Record<string, string> = {
  // Top level
  AI: 'AI',
  Product: '제품',
  Solutions: '솔루션',
  Resources: '리소스',
  Company: '회사',
  Docs: '문서',
  'Sign In': '로그인',
  'Start for Free': '무료로 시작하기',

  // AI menu
  'TiDB for Agentic AI': '에이전틱 AI를 위한 TiDB',
  'Database for Agentic AI': '에이전틱 AI용 데이터베이스',
  'Purpose-built for agent memory, state, and multi-hop reasoning':
    '에이전트 메모리, 상태, 멀티홉 추론을 위해 설계되었습니다',
  'Persistent Context for AI Agents': 'AI 에이전트를 위한 영구 컨텍스트',
  'Persistent, queryable memory for AI agents with per-agent isolation':
    '에이전트별로 격리되는, 쿼리 가능한 AI 에이전트용 영구 메모리',
  'Build AI Applications': 'AI 애플리케이션 구축',
  'SDKs, guides, and templates for shipping AI apps fast':
    'AI 앱을 빠르게 출시하기 위한 SDK, 가이드, 템플릿',
  'Vector Search & RAG': '벡터 검색 및 RAG',
  'Native vector indexing and retrieval-augmented generation pipelines':
    '네이티브 벡터 인덱싱과 검색 증강 생성(RAG) 파이프라인',
  'AI Startup Program': 'AI 스타트업 프로그램',
  'Scale faster without letting infrastructure become the bottleneck':
    '인프라 병목 없이 더 빠르게 성장하세요',
  PROGRAM: '프로그램',

  // Product menu
  'Distributed SQL database': '분산 SQL 데이터베이스',
  'Power transactional and AI applications with an open-source distributed SQL database.':
    '오픈 소스 분산 SQL 데이터베이스로 트랜잭션 및 AI 애플리케이션을 구동하세요.',
  'Product Overview': '제품 개요',
  'Deployment Options': '배포 옵션',
  'Fully managed service': '완전 관리형 서비스',
  'Deploy on your own infrastructure': '자체 인프라에 배포',
  'Public Preview': '퍼블릭 프리뷰',
  'Managed analytics and search': '관리형 분석 및 검색',
  'Analyze data with SQL, full-text search, and vector search in a managed warehouse.':
    '관리형 웨어하우스에서 SQL, 전문 검색, 벡터 검색으로 데이터를 분석하세요.',
  'Explore TiDB Cloud Lake': 'TiDB Cloud Lake 살펴보기',
  Ecosystem: '에코시스템',
  Integrations: '통합',
  Pricing: '요금제',
  'Compare plans and pricing for TiDB and TiDB Cloud Lake':
    'TiDB와 TiDB Cloud Lake의 요금제와 가격을 비교해 보세요',
  'View Pricing': '요금제 보기',

  // Solutions menu
  'By Use Case': '사용 사례별',
  'Lower Infrastructure Costs': '인프라 비용 절감',
  'Enable Operational Intelligence': '운영 인텔리전스 구현',
  'Modernize MySQL Workloads': 'MySQL 워크로드 현대화',
  'Build GenAI Applications': '생성형 AI 애플리케이션 구축',
  'Build Persistent Context for AI Agents': 'AI 에이전트를 위한 영구 컨텍스트 구축',
  'By Industry': '산업별',
  Fintech: '핀테크',
  eCommerce: '전자상거래',
  'Logistics & Supply Chain': '물류 및 공급망',
  'Customer Stories': '고객 사례',
  'Trusted and verified by innovation leaders around the world.':
    '전 세계 혁신 기업들이 신뢰하고 검증했습니다.',

  // Resources menu
  Learn: '학습',
  Blog: '블로그',
  'eBooks & Whitepapers': '전자책 및 백서',
  'Webinars and Videos': '웨비나 및 동영상',
  'Compare Databases': '데이터베이스 비교',
  Playbooks: '플레이북',
  Engage: '참여',
  Events: '이벤트',
  'Discord Community': 'Discord 커뮤니티',
  'Developer Hub': '개발자 허브',
  Courses: '강좌',
  'Hands-on Labs': '실습 랩',
  Certifications: '인증',

  // Company menu
  About: '회사 정보',
  'Press Releases & News': '보도 자료 및 뉴스',
  'About Us': '회사 소개',
  Careers: '채용',
  Partners: '파트너',
  'Contact Us': '문의하기',
  'Explore how TiDB ensures the confidentiality and availability of your data.':
    'TiDB가 데이터의 기밀성과 가용성을 어떻게 보장하는지 알아보세요.',

  // Footer
  Articles: '아티클',
  'Events & Webinars': '이벤트 및 웨비나',
  'Developer Guide': '개발자 가이드',
  FAQs: '자주 묻는 질문',
  Support: '지원',
  News: '뉴스',
  Security: '보안',
  'Release Support': '릴리스 지원',
  'Brand Guidelines': '브랜드 가이드라인',
  'Stay Connected': '소식 받기',
  'Sign up to receive periodic updates and feature releases to your email.':
    '정기 업데이트와 새로운 기능 소식을 이메일로 받아보세요.',
  'Loading subscription form...': '구독 양식을 불러오는 중...',
  '© 2026 PingCAP. All Rights Reserved.': '© 2026 PingCAP. 모든 권리 보유.',
  'Privacy Policy': '개인정보 처리방침',
  Legal: '법적 고지',

  // Hello bar
  'New in Public Preview – ': '퍼블릭 프리뷰 신규 출시 – ',
  ' and ': ' 및 ',
  'PostgreSQL Support': 'PostgreSQL 지원',

  // Screen-reader labels
  'Main navigation': '주 메뉴',
  'Open menu': '메뉴 열기',
  'Close menu': '메뉴 닫기',
  Language: '언어',
}

const DICTIONARIES: Record<Exclude<NavLocale, 'en'>, Record<string, string>> = { ko: KO }

/** Menu text in a locale. English, or text with no translation, is returned as is. */
export function navText(locale: NavLocale, text: string): string {
  if (locale === 'en') return text
  return DICTIONARIES[locale][text] ?? text
}

const WWW = 'https://www.pingcap.com/'

/**
 * A menu link in a locale. www.pingcap.com links, absolute or site-relative,
 * go to the locale's copy under /<locale>/ (WordPress serves Korean pages there,
 * and nginx forwards the /ko/ copies of this app's pages). Other hosts and
 * in-page anchors are returned unchanged.
 */
export function navHref(locale: NavLocale, href: string): string {
  if (locale === 'en') return href
  const prefix = `/${locale}/`
  if (href.startsWith(WWW)) {
    const path = `/${href.slice(WWW.length)}`
    return path.startsWith(prefix) ? href : `${WWW}${locale}${path}`
  }
  if (href.startsWith('/') && !href.startsWith('//')) {
    return href.startsWith(prefix) || href === `/${locale}` ? href : `/${locale}${href}`
  }
  return href
}

/** Keys of menu data objects whose string values are shown to visitors. */
const TEXT_KEYS = new Set([
  'label',
  'title',
  'subtitle',
  'description',
  'badge',
  'badges',
  'cardsLabel',
])

/**
 * A copy of menu data with its visible text and links in a locale. Walks plain
 * objects and arrays; text under TEXT_KEYS goes through `navText`, `href`
 * and `*Href` keys through `navHref`, and everything else (icons, class names) is kept.
 */
export function localizeNav<T>(locale: NavLocale, value: T): T {
  if (locale === 'en') return value
  const walk = (node: unknown, key?: string): unknown => {
    if (typeof node === 'string') {
      // `href`, and named links such as a section's `titleHref`.
      if (key && /(^h|H)ref$/.test(key)) return navHref(locale, node)
      return key && TEXT_KEYS.has(key) ? navText(locale, node) : node
    }
    if (Array.isArray(node)) return node.map((child) => walk(child, key))
    if (node && typeof node === 'object' && Object.getPrototypeOf(node) === Object.prototype) {
      return Object.fromEntries(
        Object.entries(node as Record<string, unknown>).map(([k, v]) => [k, walk(v, k)])
      )
    }
    return node
  }
  return walk(value) as T
}
