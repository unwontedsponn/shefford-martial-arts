import { ArrowRight } from "lucide-react";
import { Hero, SectionTitle } from "@/components/layout/sections";
import { FirstVisit } from "@/components/layout/intro";
import { DisciplineList } from "@/components/disciplines";
import { WeekOverview } from "@/components/timetable";
import { ActionLink } from "@/components/ui/action";
import { classes, disciplines } from "@/lib/content";
import { pageMetadata, websiteJsonLd } from "@/lib/seo";
import { home } from "@/lib/site-config";

export const metadata = pageMetadata(home);

export default function Home() {
  const schema = websiteJsonLd(home);
  return (
    <>
      <Hero disciplines="/disciplines" timetable="/timetable" />
      {disciplines.length > 0 && (
        <section className="wrap section pb-0 space-y-8">
          <SectionTitle label="Local training">
            Find your discipline
          </SectionTitle>
          <DisciplineList items={disciplines} />
        </section>
      )}
      {classes.length > 0 && (
        <section className="wrap section space-y-8">
          <div className="section-links">
            <SectionTitle label="Weekly training">When to train</SectionTitle>
            <ActionLink href="/timetable" variant="text">
              Full timetable <ArrowRight aria-hidden size={20} />
            </ActionLink>
          </div>
          <WeekOverview classes={classes} />
        </section>
      )}
      <FirstVisit />
      <section className="wrap section split">
        <SectionTitle label="About the project">
          Independent clubs, local people.
        </SectionTitle>
        <div className="reading space-y-5">
          <p className="intro">
            We bring independent martial arts clubs across Shefford and the
            surrounding villages together in one place. Our aim is to make local
            training easier to discover and help more people get involved. Each
            club retains its own identity, instructors and membership
            arrangements.
          </p>
          <p className="support border-t border-divider pt-4">
            Our area covers Shefford, Clifton, Campton, Meppershall and
            Chicksands.
          </p>
          <div className="actions">
            <ActionLink href="/clubs">
              Find a club <ArrowRight aria-hidden size={20} />
            </ActionLink>
            <ActionLink href="/about" variant="text">
              About the project <ArrowRight aria-hidden size={18} />
            </ActionLink>
          </div>
        </div>
      </section>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      )}
    </>
  );
}
