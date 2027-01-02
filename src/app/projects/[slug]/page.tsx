import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, getAllProjects } from "@/data/projects";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import "./casestudy.css";

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

const sectionId = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === slug);
  const moreWork = [1, 2, 3].map(
    (offset) => allProjects[(currentIndex + offset) % allProjects.length]
  );
  const gallery = project.process.filter((section) => section.image);

  const toc = [
    { label: "Overview", href: "#overview" },
    { label: "Problems", href: "#problems" },
    { label: "Solution", href: "#solution" },
    { label: "Results", href: "#results" },
    ...project.process
      .filter((section) => section.heading)
      .map((section) => ({
        label: section.heading as string,
        href: `#${sectionId(section.heading as string)}`,
      })),
    { label: "Gallery", href: "#gallery" },
    { label: "More work", href: "#more-work" },
  ];

  const meta: Array<[string, React.ReactNode]> = [
    ["Client", project.title],
    ["Scope", project.hoverServices ?? project.subtitle],
    ["Year", project.metadata.timeline],
    ["Role", project.metadata.role],
    ["Status", project.metadata.status],
    ["Tools", project.metadata.tools],
  ];
  if (project.externalLink) {
    meta.push([
      "Link",
      <a key="link" href={project.externalLink} target="_blank" rel="noopener noreferrer">
        {project.externalLink.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight size={14} />
      </a>,
    ]);
  }

  return (
    <main className="cs-page">
      <Link href="/projects" className="cs-back">
        <ArrowLeft size={14} /> Back
      </Link>
      <nav className="cs-toc" aria-label="Case study sections">
        {toc.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>

      <header className="cs-column cs-header" id="overview">
        <h1>{project.title}</h1>
        <p className="cs-intro">{project.intro}</p>
        <dl className="cs-meta">
          {meta.map(([label, value]) => (
            <div className="cs-meta-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <figure className="cs-hero">
        <Image
          src={project.caseBackground ?? project.heroImage}
          alt={`${project.title} case study background`}
          fill
          priority
          className="cs-hero-img"
        />
        {project.cardVideo && (
          <video
            className={`cs-hero-video case-hero-video case-hero-video--${slug}`}
            src={project.cardVideo}
            poster={project.heroImage}
            autoPlay
            muted
            loop
            playsInline
          />
        )}
      </figure>

      <section className="cs-column cs-section" id="problems">
        <h2>Problems</h2>
        <p>{project.overview.problems}</p>
      </section>
      <section className="cs-column cs-section" id="solution">
        <h2>Solution</h2>
        <p>{project.overview.solution}</p>
      </section>
      <section className="cs-column cs-section" id="results">
        <h2>Results</h2>
        <p>{project.overview.results}</p>
      </section>

      {project.process.map((section, index) => (
        <section
          className="cs-column cs-section"
          id={section.heading ? sectionId(section.heading) : undefined}
          key={section.heading ?? index}
        >
          {section.heading && <h2>{section.heading}</h2>}
          {section.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}

      <section className="cs-gallery" id="gallery">
        <h2 className="cs-column">Gallery</h2>
        <div className="cs-gallery-track">
          {gallery.map((section) => (
            <figure key={section.heading}>
              <Image src={section.image as string} alt={section.heading ?? project.title} width={960} height={640} />
              {section.heading && <figcaption>{section.heading}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      <section className="cs-more" id="more-work">
        <h2 className="cs-column">More work</h2>
        <div className="cs-more-grid">
          {moreWork.map((item) => (
            <Link href={`/projects/${item.slug}`} className="cs-more-card" key={item.slug}>
              <span className="cs-more-media">
                <Image src={item.caseBackground ?? item.heroImage} alt={item.title} fill />
              </span>
              <span className="cs-more-name">{item.hoverName ?? item.title}</span>
              <span className="cs-more-services">{item.hoverServices ?? item.subtitle}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="cs-cta">
        {project.externalLink ? (
          <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
            Visit the live site <ArrowUpRight size={16} />
          </a>
        ) : (
          <Link href="/projects">Back to projects <ArrowUpRight size={16} /></Link>
        )}
      </div>
    </main>
  );
}
