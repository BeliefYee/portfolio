export const profile = {
  name: 'LEE MIDEUM',
  email: 'yme4390@gmail.com',
  github: 'https://github.com/BeliefYee',
  resume: '', // public/resume.pdf를 추가한 뒤 '/resume.pdf'로 설정하세요.
};

export const projects = [
  {
    slug: 'lms', title: 'LMS Project', category: 'LEARNING MANAGEMENT SYSTEM', subtitle: '배움에 집중할 수 있는 환경을 만듭니다.',
    description: '학습부터 공간 관리, 커뮤니티와 역량 진단까지. 학습 경험을 하나의 흐름으로 연결하는 학습관리 시스템입니다.',
    tags: ['Next.js', 'TypeScript', 'Spring Boot', 'MySQL', 'Docker'], type: '팀 프로젝트',
    role: '프론트엔드 전반 구현 · 백엔드 API 일부 연동 · 데이터베이스 일부 설정',
    features: ['학습 현황과 콘텐츠를 한눈에 확인하는 대시보드', '학습 공간 관리와 커뮤니티', '역량 진단 및 학습 정보 제공'],
    architecture: ['Next.js · TypeScript', 'Spring Boot · REST API', 'MySQL'],
    next: '담당한 API의 요청·응답과 실제 실행 화면을 보강하고, 사용자 흐름을 기준으로 개선 사항을 정리할 예정입니다.',
    github: 'https://github.com/team-lms-2026-1/LMS-project', demo: '', period: '상세 일정 등록 예정', members: '참여 인원 등록 예정',
  },
  {
    slug: 'factorypick', title: 'FactoryPick', category: 'LOCATION-BASED DATA VISUALIZATION', subtitle: '데이터 속 공장을 지도 위에서 발견합니다.',
    description: '공공데이터를 활용해 지역별 상품 생산 공장 정보를 지도에 시각화합니다. 위치와 데이터를 연결해 정보를 더 쉽게 탐색하는 서비스입니다.',
    tags: ['React', 'Vite', 'Spring Boot', 'MySQL', 'Open API'], type: '웹 서비스 프로젝트',
    role: '프론트엔드 및 백엔드 개발 · 공공데이터 API 연동 · 지도 기반 데이터 시각화',
    features: ['지역별 상품 생산 공장 정보 탐색', '공공데이터 API를 통한 공장 정보 연동', '지도 기반 위치 데이터 시각화'],
    architecture: ['React · Vite', 'Spring Boot · Open API', 'MySQL'],
    next: '실제 데이터 처리 흐름과 조회 조건을 문서화하고, 지도 탐색 과정에서 개선할 사용성을 정리할 예정입니다.',
    github: 'https://github.com/BeliefYee/FactoryPick', demo: '', period: '상세 일정 등록 예정', members: '참여 인원 등록 예정',
  },
];

export const skills = [
  { category: 'Frontend', icon: 'code', description: '사용자와 가장 가까운 곳에서', items: [
    ['React', '컴포넌트 설계, 상태 관리, 동적 UI 구현'], ['Next.js', 'App Router 기반 페이지 구성과 BFF API 설계'], ['TypeScript', '인터페이스 정의와 타입 기반 개발'], ['HTML / CSS', '시맨틱 마크업과 반응형 레이아웃'], ['JavaScript', '이벤트 처리와 비동기 데이터 연동'],
  ] },
  { category: 'Backend', icon: 'server', description: '서비스의 흐름을 견고하게', items: [
    ['Java', '객체 지향 기반 서비스 로직 작성'], ['Spring Boot', 'REST API 개발 및 외부 API 연동'], ['Python', '데이터 처리와 자동화 학습'],
  ] },
  { category: 'Database', icon: 'database', description: '데이터를 의미 있는 구조로', items: [
    ['MySQL', '데이터베이스 설계와 SQL 활용'],
  ] },
  { category: 'DevOps & Tools', icon: 'terminal', description: '함께 만들고 꾸준히 개선하기', items: [
    ['Docker', '컨테이너 기반 개발 환경 구성'], ['Git / GitHub', '브랜치 관리와 코드 협업'], ['VS Code / Eclipse', '개발 환경 구성과 디버깅'],
  ] },
];
