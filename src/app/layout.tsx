import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/Site';
export const metadata: Metadata = {
  metadataBase: new URL('https://fullstack-portfolio-dw.yme4390.chatgpt.site'),
  title: { default: 'Full-stack Developer | Portfolio', template: '%s | Developer Portfolio' },
  description: '사용자 경험부터 서버와 데이터베이스까지. LMS와 FactoryPick 개발 경험을 소개하는 풀스택 개발자 포트폴리오.',
  openGraph: { title: '기술로 문제를 해결하는 개발자', description: 'LMS · FactoryPick — Full-stack Developer Portfolio', locale: 'ko_KR', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'dark'}catch(e){}` }} /><a className="skip-link" href="#main">본문으로 이동</a><Header />{children}<Footer /></body></html>;
}
