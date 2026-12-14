'use client';

import { useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import './screen-gallery.css';
import type { ProjectScreen, ScreenGroup } from '@/data/factorypick-screens';



export default function ScreenGallery({ groups, project = 'FactoryPick', basePath = '/images/factorypick', collapsible = false }: { groups: ScreenGroup[]; project?: string; basePath?: string; collapsible?: boolean }) {
  const source = (screen: ProjectScreen) => basePath + '/' + screen.file;
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectScreen | null>(null);
  const [actualSize, setActualSize] = useState(false);
  const previousOverflow = useRef('');

  function open(screen: ProjectScreen) {
    setSelected(screen);
    setActualSize(false);
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
  }
  function restoreScroll() { document.body.style.overflow = previousOverflow.current; }

  function card(screen: ProjectScreen, modal = false) {
    return <figure className={`screen-card${modal ? ' screen-card-modal' : ''}`} key={screen.file}>
      <button className="screen-image-button" onClick={() => open(screen)} aria-label={`${screen.title} 이미지 확대`}>
        <img src={source(screen)} alt={screen.title} loading="lazy" />
        <span className="screen-expand"><Expand size={16} /> 확대 보기</span>
      </button>
      <figcaption><strong>{screen.title}</strong><p>{screen.description}</p></figcaption>
    </figure>;
  }

  return <section className="screen-gallery" aria-labelledby="screen-gallery-title">
    <header><p className="eyebrow">SERVICE SCREENS</p><h2 id="screen-gallery-title">화면으로 보는 {project}</h2><p>{collapsible ? '학생·교수·관리자와 인증 화면 127장입니다. 예시 데이터로 실행한 화면을 살펴보세요.' : '주요 페이지와 해당 화면에서 이어지는 모달을 함께 살펴보세요.'}</p></header>
    <nav className="screen-nav" aria-label={project + " 화면 바로가기"}>{groups.map(group => <a key={group.id} href={`#screen-${group.id}`}>{group.title}</a>)}</nav>
    {groups.map(group => <article className="screen-group" id={`screen-${group.id}`} key={group.id}>
      <header><h3>{group.title}</h3><p>{group.description}</p></header>
      {card(group.screen)}
      {group.modals.length > 0 && collapsible && <details className="screen-related"><summary>전체 화면 펼치기 ({group.modals.length}장)</summary><div className="screen-modal-grid">{group.modals.map(screen => card(screen, true))}</div></details>}
      {group.modals.length > 0 && !collapsible && <div className="screen-related"><h4>함께 이어지는 모달</h4><div className="screen-modal-grid">{group.modals.map(screen => card(screen, true))}</div></div>}
    </article>)}
    <dialog ref={dialog} className="screen-lightbox" onClose={restoreScroll} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} aria-labelledby="screen-lightbox-title">
      <div className="screen-lightbox-bar"><h3 id="screen-lightbox-title">{selected?.title}</h3><div><button onClick={() => setActualSize(value => !value)} aria-pressed={actualSize}>{actualSize ? '화면에 맞추기' : '원본 크기'}</button><button autoFocus onClick={() => dialog.current?.close()} aria-label="이미지 닫기"><X size={22} /></button></div></div>
      <div className={`screen-lightbox-body${actualSize ? ' actual-size' : ''}`}>{selected && <img src={source(selected)} alt={selected.title} />}</div>
    </dialog>
  </section>;
}
