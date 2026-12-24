import { notFound } from "next/navigation";
import { works } from "@/lib/portfolio";
import { ProjectViewer } from "@/components/project-viewer";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => works.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = works.find((p) => p.slug === slug);
  return { title: project?.name, description: project?.intro };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!works.some((work) => work.slug === slug)) notFound();
  return <ProjectViewer initialSlug={slug} />;
}
