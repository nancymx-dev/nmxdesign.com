import { useEffect, useState, type ReactNode } from 'react';
import './case-study.css';

type Chapter = { id: string; label: string };
export default function CaseStudyLayout({ chapters, children }: { chapters: Chapter[]; children: ReactNode }) {
  const [active, setActive] = useState(chapters[0]?.id);
  useEffect(() => {
    const update = () => {
      const current = chapters.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 200;
      }).at(-1);
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [chapters]);
  return <div className="case-study-layout">
    <aside className="case-study-chapters"><div className="case-study-chapters-inner"><p>In this story</p><nav aria-label="Case study chapters" data-testid="sticky-progress">{chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? 'location' : undefined} onClick={() => setActive(chapter.id)}>{chapter.label}</a>)}</nav></div></aside>
    <div className="case-study-story">{children}</div>
  </div>;
}
