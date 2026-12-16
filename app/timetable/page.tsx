import { WeeklyList } from "@/components/timetable";
import { PageIntro } from "@/components/layout/sections";
import { FirstVisit } from "@/components/layout/intro";
import { classes } from "@/lib/content";
import { sections } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(sections.timetable);

export default function Timetable() {
  return (
    <>
      <PageIntro title="Weekly timetable">
        Find a class that fits your week. Select a session for the club’s
        details and check with the instructor before travelling.
      </PageIntro>
      <div className="wrap section">
        <WeeklyList classes={classes} />
      </div>
      <FirstVisit />
    </>
  );
}
