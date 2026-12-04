import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AiLabBackground from './AiLabBackground';
import { aiLabEntries } from './aiLabEntries';
import type { AiLabEntryType } from './types';
import EndToEndExperimentBentoCard from './endtoendexperiment/EndToEndExperimentBentoCard';

const TYPES: { type: AiLabEntryType | 'all'; label: string }[] = [
  { type: 'all', label: 'All' },
  { type: 'experiment', label: 'Experiments' },
  { type: 'benchmark', label: 'Benchmarks' },
  { type: 'project', label: 'Projects' },
  { type: 'note', label: 'Learnings / Notes' },
];

function BenchmarkBentoCard({
  title,
  description,
  comingSoon,
}: {
  title: string;
  description: string;
  comingSoon?: boolean;
}) {
  return (
    <article className="h-full rounded-3xl border border-gray-200 bg-white/70 p-8 shadow-[0_16px_40px_rgba(24,64,39,0.06)] transition-shadow hover:shadow-[0_24px_60px_rgba(24,64,39,0.08)]">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brand-orange)]">
          Benchmark
        </span>
        <h3 className="mt-4 font-pfMarlet text-4xl font-medium leading-tight text-[var(--brand-green)]">
          {title}{' '}
          {comingSoon ? (
            <span className="text-[rgba(24,64,39,0.55)]">(coming soon)</span>
          ) : null}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[rgba(24,64,39,0.72)]">{description}</p>
      </div>

      <div className="mt-8 flex items-center justify-end">
        <div className="text-[rgba(24,64,39,0.35)]" aria-hidden="true">
          ⌁
        </div>
      </div>
    </article>
  );
}

function DarkProjectBentoCard({
  title,
  summary,
  comingSoon,
}: {
  title: string;
  summary: string;
  comingSoon?: boolean;
}) {
  return (
    <article className="relative overflow-hidden rounded-3xl bg-[var(--brand-green)] p-10 text-[var(--brand-sand)] shadow-[0_16px_40px_rgba(24,64,39,0.08)] transition-shadow hover:shadow-[0_24px_60px_rgba(24,64,39,0.1)]">
      <div className="relative z-10">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brand-yellow)]">
          Project
        </span>
        <h3 className="mt-4 font-pfMarlet text-5xl font-medium leading-tight">
          {title}{' '}
          {comingSoon ? <span className="text-[rgba(255,246,237,0.7)]">(coming soon)</span> : null}
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[rgba(255,246,237,0.75)]">
          {summary}
        </p>
        <div className="mt-8 inline-flex items-center rounded-full bg-[rgba(239,244,131,0.14)] px-6 py-2 text-sm font-bold text-[var(--brand-yellow)]">
          Coming soon
        </div>
      </div>

      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-25">
        <div className="absolute right-8 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[rgba(239,244,131,0.25)]" />
        <div className="absolute right-2 top-10 h-72 w-72 rounded-full bg-[rgba(239,244,131,0.18)]" />
      </div>
    </article>
  );
}

export default function AiLabPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const showSkills = location.hash === '#skills';
  const selectTab = (skills: boolean) => navigate({ pathname: '/ai-lab', hash: skills ? '#skills' : '#experiments' });
  const [selectedType, setSelectedType] = useState<AiLabEntryType | 'all'>('all');

  const featured = useMemo(() => {
    // Keep the layout stable while content grows.
    const index = aiLabEntries.find(
      (e) => e.id === 'designing-an-end-to-end-product-prototype-with-ai',
    );
    const benchmark = aiLabEntries.find((e) => e.id === 'figma-ai-performance-placeholder');
    const tokenAutomation = aiLabEntries.find(
      (e) => e.id === 'design-token-automation-placeholder',
    );
    return { index, benchmark, tokenAutomation };
  }, []);

  const heroTitle = 'AI Lab';
  const heroDescription =
    'Experiments, benchmarks, prototypes, and notes on applying AI to design, workflows, and product thinking.';

  const isVisible = (type: AiLabEntryType) => selectedType === 'all' || selectedType === type;
  const collapseFiltered = selectedType !== 'all';
  const keepSlot =
    (visible: boolean) =>
    (base: string) => {
      if (visible) return base;
      if (collapseFiltered) return `${base} hidden`;
      return `${base} hidden md:block md:invisible md:pointer-events-none md:select-none`;
    };

  return (
    <div className="relative w-full min-h-[calc(100dvh-var(--shell-nav-height,64px))] px-4 py-14 sm:px-8 md:px-12 lg:px-24">
      <AiLabBackground />
      <div className="relative z-[2] mx-auto w-full max-w-6xl">
        <header className="mb-12">
          <div className="relative">
            <h1 className="font-pfMarlet text-7xl font-medium leading-[0.9] text-[var(--brand-green)] sm:text-8xl">
              {heroTitle}
            </h1>
          </div>

          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[rgba(24,64,39,0.74)]">
            {heroDescription}
          </p>

          <div role="tablist" aria-label="Explore AI Lab" className="mt-10 flex flex-wrap gap-x-8 border-b border-[rgba(24,64,39,0.2)]">
            {[{ label: 'Experiments & projects', skills: false }, { label: 'AI skills & agents', skills: true }].map((tab) => (
              <button key={tab.label} type="button" role="tab" id={tab.skills ? 'tab-skills' : 'tab-experiments'} aria-controls={tab.skills ? 'panel-skills' : 'panel-experiments'} aria-selected={showSkills === tab.skills} tabIndex={showSkills === tab.skills ? 0 : -1}
                onClick={() => selectTab(tab.skills)}
                onKeyDown={(event) => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? false : event.key === 'End' ? true : !tab.skills; selectTab(next); document.getElementById(next ? 'tab-skills' : 'tab-experiments')?.focus(); } }}
                className={`min-h-12 border-b-[3px] px-1 py-3 text-left font-pfMarletItalic text-lg italic sm:text-2xl ${showSkills === tab.skills ? 'border-[var(--brand-orange)] text-[var(--brand-green)]' : 'border-transparent text-[rgba(24,64,39,0.6)]'}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className={showSkills ? 'hidden' : 'mt-8 flex flex-wrap items-center gap-6'}>
            <div className="inline-flex items-center rounded-sm bg-[var(--brand-green)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-sand)] shadow-[0_10px_22px_rgba(24,64,39,0.08)]">
              Browse by type
            </div>
            <div className="flex flex-wrap items-center gap-6">
              {TYPES.filter((t) => t.type !== 'all').map((item) => {
                const active = selectedType === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setSelectedType(item.type)}
                    className={`relative bg-transparent px-1 py-2 text-lg font-pfMarletItalic italic transition-colors ${active ? 'text-[var(--brand-orange)]' : 'text-[rgba(24,64,39,0.6)] hover:text-[var(--brand-orange)]'}`}
                  >
                    {item.label}
                    {active ? (
                      <svg
                        aria-hidden="true"
                        className="absolute -bottom-2 left-0 h-3 w-full text-[rgba(237,107,46,0.35)]"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 10"
                      >
                        <path
                          d="M0 6 Q 18 1, 35 6 T 70 6 T 100 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    ) : null}
                  </button>
                );
              })}
              {selectedType !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setSelectedType('all')}
                  className="ml-1 inline-flex items-center rounded-full border border-gray-200 bg-white/80 px-3 py-1 text-xs font-semibold text-[rgba(24,64,39,0.7)] transition-colors hover:bg-white"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>
        </header>

        <section id="panel-experiments" role="tabpanel" aria-labelledby="tab-experiments" hidden={showSkills} className="mb-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
            {featured.index ? (
              <EndToEndExperimentBentoCard
                entry={featured.index}
                visible={isVisible(featured.index.type)}
                className={keepSlot(isVisible(featured.index.type))('')}
              />
            ) : null}

            {featured.benchmark ? (
              <div
                className={keepSlot(isVisible(featured.benchmark.type))('md:col-span-4')}
                aria-hidden={!isVisible(featured.benchmark.type)}
              >
                <BenchmarkBentoCard
                  title="Design AI tools"
                  description="Stress-testing AI tools and how should designers adopt those tools for UX design."
                  comingSoon
                />
              </div>
            ) : null}
          </div>

          {featured.tokenAutomation && isVisible(featured.tokenAutomation.type) ? (
            <div className={collapseFiltered ? 'mt-0' : 'mt-6'}>
              <DarkProjectBentoCard
                title="Design Workflow Automation"
                summary="Building a bridge between LLM models writing PRD to Google Stitch making designs and AI models writing out code."
                comingSoon
              />
            </div>
          ) : null}

          {(!featured.index || !isVisible(featured.index.type)) &&
          (!featured.benchmark || !isVisible(featured.benchmark.type)) &&
          (!featured.tokenAutomation || !isVisible(featured.tokenAutomation.type)) ? (
            <div className="rounded-2xl border border-[rgba(24,64,39,0.18)] bg-white/75 p-8 text-center text-[rgba(24,64,39,0.75)]">
              No entries yet.
            </div>
          ) : null}
        </section>
        <section id="panel-skills" role="tabpanel" aria-labelledby="tab-skills" hidden={!showSkills}>
          <div className="grid gap-10 pt-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <h2 className="font-pfMarlet text-5xl leading-tight text-[var(--brand-green)] sm:text-6xl">AI skills, made to share.</h2>
              <p className="mt-6 text-lg leading-relaxed text-[rgba(24,64,39,0.75)]">A space for reusable instructions that help AI tools approach design work with more context and care.</p>
              <a className="mt-7 inline-flex min-h-11 items-center font-bold text-[var(--brand-green)] underline decoration-[#aaaadd] underline-offset-4" href="https://github.com/nancymx-dev">Visit my GitHub profile</a>
            </div>
            <div className="rounded-3xl bg-white/80 p-7 shadow-[0_16px_40px_rgba(24,64,39,0.06)] sm:p-10 md:col-span-7">
              <article className="border-b border-[rgba(24,64,39,0.16)] pb-7"><p className="text-sm font-bold text-[var(--brand-orange)]">Rovo agent</p><h3 className="mt-3 font-pfMarlet text-4xl text-[var(--brand-green)]">Design Brief Builder</h3><p className="mt-4 text-[rgba(24,64,39,0.75)]">A Rovo agent that gathers project context and creates a design brief to help designers get started.</p><Link className="mt-4 inline-flex min-h-11 items-center font-bold text-[var(--brand-green)] underline decoration-[#aaaadd] underline-offset-4" to="/ai-lab/design-brief-builder">Explore the Design Brief Builder</Link></article>
              {[{title:'iPhone Duo check', description:'A guided way to review a screen across iPhone Duo layouts and explore design options for its different poses.', url:'https://github.com/nancymx-dev/iphone-duo-check-skill'}, {title:'UX content', description:'An AI skill that helps designers and others write UX content using UX writing guidelines.', url:'https://github.com/nancymx-dev/uxcontent-skill'}, {title:'Text zoom 200%', description:'A guided workflow for reviewing designs at 200% text size and identifying layout changes that support accessibility.', url:'https://github.com/nancymx-dev/text-zoom-200-skill'}].map(skill => <article key={skill.title} className="border-b border-[rgba(24,64,39,0.16)] py-7 last:border-0 last:pb-0"><h3 className="font-pfMarlet text-4xl text-[var(--brand-green)]">{skill.title}</h3><p className="mt-4 text-[rgba(24,64,39,0.75)]">{skill.description}</p><a className="mt-4 inline-flex min-h-11 items-center font-bold text-[var(--brand-green)] underline decoration-[#aaaadd] underline-offset-4" href={skill.url}>View {skill.title} on GitHub</a></article>)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
