import { notFound } from "next/navigation";
import WorkDetail from "@/components/works/WorkDetail";
import { WORKS } from "@/lib/data";

export async function generateStaticParams() {
  return WORKS.map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();

  const nextWorks = WORKS.filter((w) => w.slug !== slug).slice(0, 3);

  return <WorkDetail work={work} nextWorks={nextWorks} />;
}
