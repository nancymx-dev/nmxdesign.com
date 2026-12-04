import { Link } from 'react-router-dom';
import AiLabBackground from './AiLabBackground';

const sections = [
  { id: 'the-gap', label: 'The problem' },
  { id: 'overview', label: 'Meet the agent' },
  { id: 'walkthrough', label: 'How it works' },
  { id: 'outcome', label: 'The Confluence outcome' },
];

function Video({ name, label, caption, summary }: { name: string; label: string; caption: string; summary: string }) {
  return <>
    <figure className="mt-7">
      <div className="overflow-hidden rounded-3xl bg-[var(--brand-green)] p-2 sm:p-3"><video className="block w-full rounded-2xl" controls playsInline preload="metadata" aria-label={label}><source src={`/AIlabs/design-brief-builder/${name}.mp4`} type="video/mp4" />Your browser does not support video playback.</video></div>
      <figcaption className="mt-3 text-sm text-[rgba(24,64,39,0.75)]">{caption}</figcaption>
    </figure>
    <details className="group mt-4 rounded-2xl bg-white/75 p-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)] [&::-webkit-details-marker]:hidden">
        Read the video summary
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <p>{summary}</p>
    </details>
  </>;
}

export default function DesignBriefBuilderPage() {
  return <div className="relative min-h-screen w-full px-4 py-12 sm:px-8 md:px-12 lg:px-24">
    <AiLabBackground />
    <main className="relative z-[2] mx-auto max-w-6xl text-[var(--brand-green)]">
      <Link to="/ai-lab#skills" className="inline-flex min-h-11 items-center font-semibold underline decoration-[#aaaadd] underline-offset-4">← Back to AI Lab</Link>
      <header className="mb-12 mt-8 grid gap-7 border-b border-[rgba(24,64,39,0.18)] pb-10 md:grid-cols-12">
        <div className="md:col-span-8"><h1 className="font-pfMarlet text-6xl leading-none sm:text-7xl md:text-8xl">Design Brief Builder</h1><p className="mt-6 max-w-2xl text-xl leading-relaxed">A Rovo agent that helps designers move from a Jira ticket to a thoughtful starting point for design work.</p></div>
        <div className="md:col-span-4 md:self-end"><strong>Built with Rovo</strong><p className="mt-2">Exploring a more connected way to pick up projects and prepare for design.</p></div>
      </header>
      <div className="flex flex-col gap-10 md:grid md:grid-cols-12">
        <aside className="order-first rounded-3xl bg-white/75 p-6 md:order-last md:col-span-4 md:self-start"><h2 className="font-pfMarlet text-3xl">On this page</h2><nav aria-label="On this page" className="mt-4 flex flex-wrap gap-x-5 md:flex-col">{sections.map(section => <a key={section.id} className="flex min-h-11 items-center py-2 underline decoration-[#aaaadd] underline-offset-4" href={`#${section.id}`}>{section.label}</a>)}</nav></aside>
        <article className="space-y-16 text-lg leading-relaxed md:col-span-8 [&_h2]:font-pfMarlet [&_h2]:text-4xl [&_h2]:leading-tight sm:[&_h2]:text-5xl [&_section]:scroll-mt-28 [&_section>p]:mt-5">
          <section id="the-gap"><h2>Starting with a better brief</h2><p>A project lands in Jira. There might be a ticket and a PRD, but no design brief to bring the work together.</p><p>That leaves designers to piece together the context, find the right references and work out where to begin. I wanted to make that first step easier, so I built Design Brief Builder: a Rovo agent that helps turn existing project information into a starting point for design.</p><p className="rounded-2xl bg-white/75 p-6">A clearer starting point for the work, with the designer still leading the process.</p></section>
          <section id="overview"><h2>Meet the agent</h2><p>Design Brief Builder brings together the information already available around a project and helps shape it into a structured brief. Here’s a quick look at the agent and its setup.</p><Video name="design-brief-overview" label="Design Brief Builder agent overview" caption="A quick overview of the Design Brief Builder agent." summary="The agent setup describes how it uses project information to prepare a design brief, with instructions for gathering context and guiding the designer through the work." /></section>
          <section id="walkthrough"><h2>From ticket to starting point</h2><p>The workflow helps a designer find a project, bring together relevant context and prepare a brief they can build on. The aim is to spend less time collecting information and more time understanding the problem.</p><ol className="mt-6 list-decimal space-y-3 pl-6"><li><strong>Find the work:</strong> Start with a project ticket in Jira and identify the design work to pick up.</li><li><strong>Gather the context:</strong> Bring the available project information and references together.</li><li><strong>Shape the brief:</strong> Use that context to create a structured starting point for the design process.</li></ol><Video name="design-brief-walkthrough" label="Walkthrough of the Design Brief Builder agent" caption="A walkthrough of the agent in action." summary="A designer asks the agent to find a priority ticket and prepare a brief. The agent presents work to choose from, gathers related information and references, asks for missing details, and prepares a Confluence draft for review." /></section>
          <section id="outcome"><h2>A brief ready to build on</h2><p>The outcome is a structured Confluence page that gives the designer a place to start. It brings the project context into one place so the designer can review it, ask better questions and continue shaping the work.</p><Video name="design-brief-outcome" label="The final Confluence design brief" caption="The resulting design brief in Confluence." summary="The resulting Confluence page brings together project information, relevant references, the problem and goals, and a proposed design plan. It gives the designer a starting point to review and develop." /></section>
        </article>
      </div>
    </main>
  </div>;
}
