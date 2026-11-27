import Link from 'next/link';
export default function NotFound() { return <main id="main" className="not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>페이지를 찾을 수 없습니다.</h1><p>주소를 확인하거나 홈에서 프로젝트를 살펴보세요.</p><Link className="button primary" href="/">홈으로 돌아가기</Link></main>; }
