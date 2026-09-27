import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { ScrollProgress } from "@/components/projects/ScrollProgress";
import { projects } from "@/data/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: `${project.tagline} — ${project.overview}`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} · Vinoth Praba`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <>
      <ScrollProgress />
      <CaseStudy
        project={project}
        index={index}
        prev={prev ? { slug: prev.slug, name: prev.name } : undefined}
        next={next ? { slug: next.slug, name: next.name } : undefined}
      />
    </>
  );
}
