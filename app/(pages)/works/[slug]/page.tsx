import { works } from "@/lib/data";
import { notFound } from "next/navigation";
import WorkDetail from "@/components/works/WorkDetail";

export async function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const nextWorks = works.filter((w) => w.slug !== slug).slice(0, 3);

  return <WorkDetail work={work} nextWorks={nextWorks} />;
}
