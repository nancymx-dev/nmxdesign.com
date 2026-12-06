/// <reference types="vite/client" />
import { animated, useTrail } from '@react-spring/web';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { type Project } from './AnimatedCard.tsx';
import './case-studies-journal.css';

const CaseStudiesMotionLab = import.meta.env.DEV
  ? lazy(() => import('./CaseStudiesMotionLab'))
  : null;

const caseStudyItems: Project[] = [
  {
    slug: 'apex-wrapped',
    title: 'Apex Wrapped',
    description:
      'An AI-assisted performance review experience that helps people gather work evidence, structure their thinking, and write stronger review narratives with less friction.',
    display_photo: '/perftooldesigns/display_photo.jpeg',
    hover_video: '/perftooldesigns/Apexwrapped/Apexwrappedcardvideo.MOV',
    media_fit: 'cover',
    tags: ['AI', 'UX', 'Product Design', 'Product Management'],
  },
  {
    slug: 'modc',
    title: 'Multi-org domain claim',
    description:
      'Designed an enterprise admin experience for organizations without an identity provider to manage shared domains across complex structures, driving an estimated $100k in monthly Admin Hub revenue.',
    display_photo: '/modc/modccover.png',
    hover_video: '/modc/Claimaccounts.MOV',
    hover_video_preload: 'auto',
    media_fit: 'cover',
    // Keep the top UI visible; crop more from the bottom.
    media_image_class: 'object-[50%_18%]',
    // Trim the recording's dark edge pixels without noticeably cropping the UI.
    media_video_class: 'scale-x-[1.004]',
    tags: ['Enterprise', 'Admin UX', 'Governance'],
  },
  {
    slug: 'uplinked',
    title: 'Uplinked',
    description:
      'Workforce Management System dashboard design for a physical security company managing hundreds of guards across multiple worksites.',
    display_photo: '/uplinked/FinalDashboard.jpg',
    hover_video: '/uplinked/Uplinkedcardvideo.mov',
    media_image_class: 'object-top',
    tags: ['UX', 'Project Management', 'Dashboard', 'Web', 'Mobile'],
  },
  {
    slug: 'jiraplaybook',
    title: 'Jira Playbook',
    description:
      'A practical delivery playbook to improve team alignment, planning and execution across Jira squads.',
    display_photo: '/jiraplaybook/DisplayimageJiraplaybook.jpg',
    tags: ['UX', 'Way of working', 'Playbook', 'Workshop'],
  },
];

const CaseStudies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [videosPlaying, setVideosPlaying] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setVideosPlaying(!reducedMotion.matches);
    updateMotion();
    reducedMotion.addEventListener('change', updateMotion);
    return () => reducedMotion.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    sectionRef.current?.querySelectorAll('video').forEach((video) => {
      if (videosPlaying) void video.play().catch(() => {});
      else video.pause();
    });
  }, [videosPlaying]);

  const trail = useTrail(3, {
    from: { opacity: 0, transform: 'translateY(30px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    delay: 200,
  });

  return (
    <animated.section ref={sectionRef} style={trail[0]} className="case-journal">
      <animated.div style={trail[1]} className="case-journal-intro">
        <div>
          <h1>
            Case Studies<span aria-hidden="true">.</span>
          </h1>
          <p>A collection of projects and ideas brought to life.</p>
          <button
            className="case-journal-motion"
            type="button"
            onClick={() => setVideosPlaying((playing) => !playing)}
          >
            {videosPlaying ? 'Pause videos' : 'Play videos'}
          </button>
        </div>
        <p className="case-journal-note">a closer look at the work</p>
      </animated.div>
      <animated.div style={trail[2]} className="case-journal-grid">
        {caseStudyItems.map((item) => (
          <Link className="case-journal-card" key={item.slug} to={`/case-studies/${item.slug}`}>
            <span className="case-journal-tape" aria-hidden="true" />
            <div
              className={`case-journal-media ${item.slug === 'apex-wrapped' || item.slug === 'modc' ? 'case-journal-media-crop' : ''}`}
            >
              {item.display_photo && <img src={item.display_photo} alt="" loading="lazy" />}
              {item.hover_video && (
                <video
                  src={item.hover_video}
                  poster={item.display_photo}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="case-journal-caption">
              {item.tags && <p className="case-journal-meta">{item.tags.join(' · ')}</p>}
              <h2>{item.title}</h2>
              <p className="case-journal-description">{item.description}</p>
              <div className="case-journal-bottom">
                <span className="case-journal-action">
                  <span className="case-journal-stamp" aria-hidden="true">
                    <img src="/sunflower-stamp.svg" alt="" />
                    <img
                      className="case-journal-stamp-hover"
                      src="/sunflower-stamp-hover.svg"
                      alt=""
                    />
                  </span>
                  <span className="case-journal-action-label">View case study</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </animated.div>
      {CaseStudiesMotionLab && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('motion-lab') ? (
        <Suspense fallback={null}><CaseStudiesMotionLab /></Suspense>
      ) : null}
    </animated.section>
  );
};

export default CaseStudies;
