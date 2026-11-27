'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Code2, Sun, Moon, Menu, X, Github, Download, Mail } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Header() {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === 'light'); }, []);
  function toggle() { const next = !light; setLight(next); document.documentElement.dataset.theme = next ? 'light' : 'dark'; try { localStorage.setItem('portfolio-theme', next ? 'light' : 'dark'); } catch {} }
  return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="포트폴리오 홈"><span className="brand-icon"><Code2 size={23} /></span>{profile.name}<span className="brand-dot">.</span></Link><nav className={open ? 'navigation open' : 'navigation'} aria-label="주 메뉴">{[['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience']].map(([label, id]) => <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>Contact</Link></nav><div className="header-controls"><button className="icon-button" onClick={toggle} aria-label={light ? '다크 모드로 전환' : '라이트 모드로 전환'}>{light ? <Moon size={19} /> : <Sun size={19} />}</button><button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="메뉴 열기 또는 닫기">{open ? <X /> : <Menu />}</button></div></div></header>;
}

export function ProfileLinks({ compact = false }: { compact?: boolean }) {
  return <div className="profile-links">{profile.github ? <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub</a> : <span className="button secondary unavailable" title="GitHub 주소 등록 예정"><Github size={17} />GitHub <small>등록 예정</small></span>}{!compact && (profile.resume ? <a className="button text-button" href={profile.resume} download><Download size={17} />이력서</a> : <span className="button text-button unavailable"><Download size={17} />이력서 <small>등록 예정</small></span>)}</div>;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2400); } catch { setError(true); } }
  return <section id="contact" className="contact section"><div><p className="eyebrow">LET’S BUILD SOMETHING MEANINGFUL</p><h2>다음 도전을<br />함께하고 싶습니다<span>.</span></h2><p>더 나은 서비스를 만드는 일에 관심이 있습니다.<br />새로운 기회와 기술 이야기를 기다립니다.</p></div><div className="contact-actions">{profile.email ? <><a className="button primary" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}</a><button className="button secondary" onClick={copy}>{copied ? '복사 완료' : '이메일 복사'}</button><span role="status">{error ? '이메일 주소를 직접 복사해 주세요.' : copied ? '이메일을 클립보드에 복사했습니다.' : ''}</span></> : <div className="contact-pending"><Mail size={24} /><strong>연락처 등록 예정</strong><span>이메일과 GitHub 정보를 준비하고 있습니다.</span></div>}<ProfileLinks /></div></section>;
}

export function Footer() { return <footer className="footer"><a href="/" className="footer-brand"><Code2 size={18} /> Build. Learn. Grow.</a><p>© {new Date().getFullYear()} Developer Portfolio</p><a href="#main">Back to top</a></footer>; }
