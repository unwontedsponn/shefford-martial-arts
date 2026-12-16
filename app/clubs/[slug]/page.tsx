import { notFound } from "next/navigation";
import { ClubDetails } from "@/components/clubs";
import { PageIntro } from "@/components/layout/sections";
import { FirstVisit } from "@/components/layout/intro";
import { classes, directory, reviewing } from "@/lib/content";
import { clubPage } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/clubs/[slug]">;

export function generateStaticParams() {
  // Cache Components requires a non-empty validation set even before launch.
  return directory.clubs.length
    ? directory.clubs.map(({ slug }) => ({ slug }))
    : [{ slug: "__unlisted__" }];
}

async function getClub({ params }: Props) {
  const { slug } = await params;
  return directory.clubs.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return pageMetadata(clubPage(await getClub(props)));
}

export default async function ClubProfile(props: Props) {
  const club = await getClub(props);
  return (
    <>
      <PageIntro title={club.name} parent={{ label: "Clubs", href: "/clubs" }}>
        {club.introduction}
        {reviewing && club.workingName && (
          <p className="support mt-3">Working name for this listing.</p>
        )}
      </PageIntro>
      <ClubDetails
        club={club}
        classes={classes.filter((row) => row.club.id === club.id)}
      />
      <FirstVisit />
    </>
  );
}
