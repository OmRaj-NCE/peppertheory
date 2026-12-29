import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { getProjectBySlug, PORTFOLIO_PROJECTS } from "@/data/projects";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: "Project Not Found", noIndex: true });

  return buildMetadata({
    title: `${project.title} — ${project.statusLabel}`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Work", path: "/work" },
              { name: project.title, path: `/work/${project.slug}` },
            ])
          ),
        }}
      />
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#17151D] pt-28 pb-20 text-[#F5F0E8] sm:pt-36 sm:pb-28 pt-noise pt-noise-dark"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-[28rem] w-[28rem] rounded-full opacity-22 blur-[130px]"
          style={{ backgroundColor: project.accent }}
        />

        <div className="pt-container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em] text-[#F5F0E8]/60"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <Link href="/work" className="hover:underline">
              Work
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
            <span style={{ color: project.accent }}>{project.title}</span>
          </nav>

          <span
            className="inline-flex rounded-full px-3.5 py-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
            style={{ backgroundColor: project.accent }}
          >
            {project.statusLabel}
          </span>

          <h1 className="mt-6 text-display-xl uppercase text-[#F5F0E8]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-[#F5F0E8]/74">
            {project.overview}
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button
              href={project.liveUrl}
              external
              variant="lime"
              size="lg"
              showArrow
            >
              Visit Live Website
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Build Something Similar
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="pt-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[1.75rem] border border-[#17151D]/12 bg-[#EDE6DA] p-6">
              <p className="eyebrow text-[#524E5D]">Sector</p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#17151D]">
                {project.industry}
              </p>

              <p className="eyebrow mt-5 text-[#524E5D]">Project Type</p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#17151D]">
                {project.category}
              </p>

              <p className="eyebrow mt-5 text-[#524E5D]">Disciplines</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[#17151D]/15 bg-[#F5F0E8] px-3 py-1 text-xs text-[#17151D]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#17151D]/10 bg-[#17151D] p-6 text-xs leading-relaxed text-[#F5F0E8]/70">
              <p className="eyebrow mb-2 text-[#C7F36B]">Transparency Note</p>
              {project.experienceNotes.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div>
              <p className="eyebrow text-[#5265F5]">Experience Focus</p>
              <h2 className="mt-3 text-display-md text-[#17151D]">
                Key design &amp; structural highlights
              </h2>
              <ul className="mt-6 space-y-3.5">
                {project.focusAreas.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-2xl border border-[#17151D]/10 bg-[#EDE6DA]/70 p-5 text-sm sm:text-base text-[#17151D]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#5265F5]"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#17151D]/12 pt-8">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] hover:text-[#FF7357]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Work
              </Link>
              <Link
                href={project.relatedServiceHref}
                className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#5265F5] hover:underline"
              >
                Related: {project.relatedServiceLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-[2rem] bg-[#17151D] p-7 text-[#F5F0E8] transition-transform hover:-translate-y-1 sm:p-9"
            >
              <div>
                <p className="eyebrow text-[#F5F0E8]/55">Next Project</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowUpRight className="h-7 w-7 text-[#C7F36B] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
