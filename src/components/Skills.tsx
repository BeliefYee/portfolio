'use client';
import { useState } from 'react';
import { Code2, Server, Database, Terminal, Plus, Minus } from 'lucide-react';
import { skills } from '@/data/portfolio';
export default function Skills() {
  const [selected, setSelected] = useState<string | null>('React');
  const icons = [Code2, Server, Database, Terminal];
  return <section className="section" id="skills"><div className="section-heading"><div><p className="eyebrow">MY TOOLKIT</p><h2>기술을 넘어, 구현으로<span>.</span></h2></div><p>기술을 선택하고, 연결하고, 서비스로 만듭니다.<br />각 기술을 선택하면 활용 역량을 확인할 수 있습니다.</p></div><div className="skills-grid">{skills.map((group, i) => { const Icon = icons[i]; return <article className="skill-card" key={group.category}><Icon className="accent" size={25} /><h3>{group.category}</h3><p>{group.description}</p><div className="skill-list">{group.items.map(([name, desc]) => <div key={name}><button aria-expanded={selected === name} onClick={() => setSelected(selected === name ? null : name)}>{name}{selected === name ? <Minus size={14} /> : <Plus size={14} />}</button>{selected === name && <p className="skill-detail">{desc}</p>}</div>)}</div></article>; })}</div></section>;
}
