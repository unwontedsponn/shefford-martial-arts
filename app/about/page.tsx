import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/layout/sections";
import { ActionLink } from "@/components/ui/action";
import { sections } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(sections.about);

export default function About() {
  return (
    <>
      <PageIntro title="About the collective">
        Shefford &amp; Clifton Martial Arts is a local guide for people looking
        for somewhere to train in these two Bedfordshire villages.
      </PageIntro>
      <section className="wrap section split">
        <h2 className="heading">Why bring clubs together?</h2>
        <div className="reading prose-flow">
          <p>
            It’s easy to pass a village hall every day without knowing what
            happens there in the evening. We want neighbours to be able to find
            a class, understand what it involves and feel comfortable making
            that first enquiry.
          </p>
          <p>
            Putting disciplines and training times in one place helps
            independent instructors reach local residents. It also gives people
            who already train a way to discover another practice nearby.
          </p>
          <h3 className="subheading">Who runs the classes?</h3>
          <p>
            Each club runs its own training, sets its fees and manages its
            membership. A listing here carries no shared membership,
            accreditation or formal affiliation. Please go directly to the club
            for its latest arrangements.
          </p>
          <div className="actions">
            <ActionLink href="/clubs">
              Explore clubs <ArrowRight aria-hidden size={20} />
            </ActionLink>
            <ActionLink href="/getting-started" variant="text">
              Getting started <ArrowRight aria-hidden size={18} />
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
