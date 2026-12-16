import { ClubList } from "@/components/clubs";
import { PageIntro } from "@/components/layout/sections";
import { FirstVisit, Unlisted } from "@/components/layout/intro";
import { directory, classes } from "@/lib/content";
import { sections } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(sections.clubs);

export default function Clubs() {
  return (
    <>
      <PageIntro title="Clubs">
        Meet the independent clubs in Shefford and the surrounding villages.
        Choose a club for details of its instructor, venue and weekly training.
      </PageIntro>
      <div className="wrap section">
        {directory.clubs.length ? (
          <ClubList clubs={directory.clubs} classes={classes} />
        ) : (
          <Unlisted subject="club details" />
        )}
      </div>
      {directory.clubs.length > 0 && <FirstVisit />}
    </>
  );
}
