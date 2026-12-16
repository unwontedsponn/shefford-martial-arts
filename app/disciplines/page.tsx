import { DisciplineList } from "@/components/disciplines";
import { PageIntro } from "@/components/layout/sections";
import { FirstVisit, Unlisted } from "@/components/layout/intro";
import { disciplines } from "@/lib/content";
import { sections } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(sections.disciplines);

export default function Disciplines() {
  return (
    <>
      <PageIntro title="Disciplines">
        How would you like to train? Explore the origins of each martial art,
        what practice feels like and where you can try it locally.
      </PageIntro>
      <div className="wrap section">
        {disciplines.length ? (
          <DisciplineList heading="h2" items={disciplines} />
        ) : (
          <Unlisted subject="discipline details" />
        )}
      </div>
      {disciplines.length > 0 && <FirstVisit />}
    </>
  );
}
