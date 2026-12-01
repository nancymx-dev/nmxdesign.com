import { Link } from 'react-router-dom';
import { apexSlides } from './data/apexWrappedCards';
import CaseStudyLayout from './case-studies/shared/CaseStudyLayout';
import CaseStudySlides from './case-studies/shared/CaseStudySlides';
import CaseStudyMedia from './case-studies/shared/CaseStudyMedia';
import ImpactStats, { AnimatedNumber } from './case-studies/shared/ImpactStats';

const chapters = [{id:'overview',label:'Overview'}, {id:'problem',label:'Problem & Goal'}, {id:'opportunity',label:'Business Opportunity'}, {id:'status-quo',label:'Status Quo'}, {id:'process-overview',label:'The Process'}, {id:'product-launch',label:'Final Product'}, {id:'impact',label:'Impact'}, {id:'learnings',label:'Learnings'}];
const ApexWrappedPage = () => <div data-testid="apex-wrapped-page"><CaseStudyLayout chapters={chapters}>
  <section id="overview" className="case-study-hero"><Link className="case-study-eyebrow" to="/case-studies">Case Study</Link><h1>Apex Wrapped</h1><p>Created Atlassian's first AI-powered performance review tool, leading a cross-functional team to launch this internal tool which saved ~10,000 hours for 30% of Atlassian employees.</p>
    <ImpactStats><AnimatedNumber value={10000} prefix="~" /> hours saved for <AnimatedNumber value={30} suffix="%" /> of Atlassian employees.</ImpactStats>
    <CaseStudyMedia autoplay media={{type:'video',src:'/perftooldesigns/Apexwrapped/APEXWrapped launch video.MP4',alt:'APEX Wrapped launch video'}} />
    <div className="case-study-meta"><div><strong>My Role</strong><p>Driver, Owner &amp; Product designer</p></div><div><strong>Team</strong><p>Zeynep (Visual Design), Jesse &amp; Hamish (Engineering)</p></div><div><strong>Scope</strong><p>Org-wide internal product (Jira, Atlas, Confluence)</p></div><div><strong>Scale</strong><p>10,000+ employees</p></div><div><strong>Delivery</strong><p>9-month delivery</p></div></div>
  </section><CaseStudySlides slides={apexSlides} carousel /></CaseStudyLayout></div>;
export default ApexWrappedPage;
