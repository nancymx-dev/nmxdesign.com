import { Link } from 'react-router-dom';
import { modcSlides } from './modcCards';
import CaseStudyLayout from '../shared/CaseStudyLayout';
import CaseStudySlides from '../shared/CaseStudySlides';
import CaseStudyMedia from '../shared/CaseStudyMedia';
import ImpactStats, { AnimatedNumber } from '../shared/ImpactStats';

const chapters = [{id:'overview',label:'Overview'}, {id:'problem',label:'Problem & Goal'}, {id:'opportunity',label:'Business Opportunity'}, {id:'process-overview',label:'The Process'}, {id:'final-product',label:'Final Product'}, {id:'impact',label:'Impact'}, {id:'learnings',label:'Learnings'}];
const MODCCaseStudyPage = () => <div className="modc-case-study" data-testid="modc-page"><CaseStudyLayout chapters={chapters}>
  <section id="overview" className="case-study-hero"><Link className="case-study-eyebrow" to="/case-studies">Case Study</Link><h1>Multi-org domain claim</h1><p>Designed an enterprise admin experience that enables large organizations without an identity provider to manage shared domains across complex organizational structures, driving an estimated $100k per month in Admin Hub revenue.</p>
    <div className="case-study-stats-grid"><ImpactStats><AnimatedNumber value={157} /><p>domains were verified by multiple organizations.</p></ImpactStats><ImpactStats><AnimatedNumber value={325} /><p>organizations were actively claiming new accounts.</p></ImpactStats><ImpactStats><AnimatedNumber value={42762} /><p>previously unmanaged accounts were brought under centralized control, enabling stronger security policies and governance.</p></ImpactStats><ImpactStats><AnimatedNumber value={128} prefix="~$" suffix="k" /><p>estimated additional monthly Guard revenue (~$1.5M annually).</p></ImpactStats></div>
    <CaseStudyMedia autoplay media={{type:'video',src:'/modc/MODC.mov',alt:'Multi-org domain claim introduction'}} />
    <div className="case-study-meta"><div><strong>My Role</strong><p>User experience designer for this project</p></div><div><strong>Team</strong><p>Product Manager, Frontend Engineers, Product Designer (visual design), Researchers (early-stage product brief)</p></div><div><strong>Scope</strong><p>Enterprise admin experience in Atlassian Admin</p></div><div><strong>Focus</strong><p>Enterprise domain management and account claiming</p></div><div><strong>Delivery</strong><p>3 months, with final design in 6 weeks</p></div></div>
  </section><CaseStudySlides slides={modcSlides} editorial /></CaseStudyLayout></div>;
export default MODCCaseStudyPage;
