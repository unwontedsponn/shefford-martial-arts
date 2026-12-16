import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/sections";
import { FirstVisit } from "@/components/layout/intro";
import { WeeklyList } from "@/components/timetable";
import { classes, directory } from "@/lib/content";
import { disciplinePage } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/disciplines/[slug]">;

export function generateStaticParams() {
  // Never enumerate draft slugs in public builds.
  return directory.disciplines.length
    ? directory.disciplines.map(({ slug }) => ({ slug }))
    : [{ slug: "__unlisted__" }];
}
async function getDiscipline({ params }: Props) {
  const { slug } = await params;
  return directory.disciplines.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return pageMetadata(disciplinePage(await getDiscipline(props)));
}

export default async function Discipline(props: Props) {
  const art = await getDiscipline(props);
  const sessions = classes.filter((row) => row.discipline.id === art.id);
  return (
    <>
      <PageIntro
        title={art.name}
        parent={{ label: "Disciplines", href: "/disciplines" }}
      >
        {art.description}
      </PageIntro>
      <section className="wrap section split">
        <div className="space-y-3">
          <p className="label">Origin · {art.origin}</p>
          <h2 className="heading">The practice</h2>
        </div>
        <div className="reading prose-flow">
          <p>{art.background}</p>
          <h3 className="subheading">How people train</h3>
          <p>{art.practice}</p>
          <h3 className="subheading">Starting out</h3>
          <p>{art.newcomer}</p>
          <p className="support">
            These are examples of the wider discipline. Each club chooses its
            own syllabus and approach.
          </p>
        </div>
      </section>
      {sessions.length > 0 && (
        <section className="wrap section pt-0 space-y-6">
          <h2 className="heading">Train locally</h2>
          <WeeklyList compact classes={sessions} />
        </section>
      )}
      <FirstVisit />
    </>
  );
}
