import { ContactSection, PageShell, SectionIntro } from "./components";
import { ReviewCarousel } from "./review-carousel";
import { assetPath } from "./site-config";
export const dynamic = "force-static";

const services = [
  ["Tree Pruning", "Clear roofs and driveways, improve structure, and keep mature trees healthy."],
  ["Tree Removal", "Careful removal of dead, hazardous, or poorly placed trees, with a clean jobsite when we leave."],
  ["Stump Grinding", "Remove tripping hazards and make room for grass, gardens, or your next project."],
  ["Emergency Service", "Prompt help for storm-damaged limbs and fallen trees when your property cannot wait."],
];

export default function Home() {
  return <PageShell><main>
    <section className="hero section-pad"><img className="hero-image" src={assetPath("/ts_hero.png")} alt="Arborist working high in a tree above a residential neighborhood" fetchPriority="high" /><div className="eyebrow reveal">TREE CARE · SALEM, VIRGINIA</div><h1 className="display reveal">Strong trees.<br /><em>Safer spaces.</em></h1><div className="hero-bottom reveal"><p>Reliable pruning, removal, and storm cleanup for homes and businesses across Salem and the Roanoke Valley.</p><a className="button button-light" href="#contact">Request a quote <span>↗</span></a></div></section>
    <section className="intro-grid section-pad"><div className="section-number">WHY US</div><h2 className="section-title reveal">Care for what<br />stands <em>tall.</em></h2><div className="intro-copy reveal"><p>Good tree work protects more than the tree. It protects your roof, your yard, and the people who use the space. We assess the whole property, explain the options, and work with a light footprint.</p><a className="text-link" href={assetPath("/about/")}>About the company <span>↗</span></a></div><img className="care-image reveal" src={assetPath("/ts_care.png")} alt="Tree-care professional inspecting the trunk of a mature residential tree" loading="lazy" /><div className="benefit-list reveal">{[["Local knowledge", "Practical care shaped by the trees, weather, and terrain of the Roanoke Valley."], ["Clear estimates", "Straight answers, written scope, and no surprise add-ons after work begins."], ["Respectful cleanup", "Lawns, beds, fences, and driveways are protected, then the debris is hauled away."]].map(([title, copy]) => <div className="benefit" key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div></section>
    <section className="services-preview section-pad"><SectionIntro kicker="SERVICES" title={<>Built around<br /><em>your property.</em></>} copy="From routine pruning to difficult removals, we match the plan and equipment to your trees, access, and goals." /><div className="service-list">{services.map(([title, copy]) => <article className="service-row reveal" key={title}><h3>{title}</h3><p>{copy}</p><span className="circle-arrow">↗</span></article>)}</div><a className="button button-dark" href={assetPath("/services/")}>View all services <span>↗</span></a></section>
    <section className="projects-preview section-pad"><SectionIntro kicker="RECENT WORK" title={<>Work that speaks<br /><em>for itself.</em></>} copy="A look at recent pruning, removals, and storm cleanup work around Salem and neighboring communities." /><div className="project-grid"><a href={assetPath("/projects/")} className="project-card reveal project-1"><img className="project-image" src={assetPath("/ts_project1.png")} alt="Tree-service crew clearing a removed tree from a residential yard" loading="lazy" /></a><a href={assetPath("/projects/")} className="project-card reveal project-2"><img className="project-image" src={assetPath("/ts_project2.png")} alt="Tree-service crew feeding trimmed branches into a wood chipper" loading="lazy" /></a></div></section>
    <ReviewCarousel /><ContactSection />
  </main></PageShell>;
}
