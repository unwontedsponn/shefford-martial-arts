import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ActionLink } from "@/components/ui/action";
import { PageIntro } from "@/components/layout/sections";
import { sections } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(sections.beginners);

export default function GettingStarted() {
  return (
    <>
      <PageIntro title="Getting started">
        You don’t have to choose a club for life. Start by finding one class
        you’d like to visit.
      </PageIntro>
      <div className="wrap section split">
        <h2 className="heading">Before you go</h2>
        <div className="reading prose-flow">
          <h3 className="subheading">Choose something you’re curious about</h3>
          <p>
            Do you like the rhythm of working on pads, or the idea of exploring
            balance with a partner? Read about the{" "}
            <Link href="/disciplines" className="inline-link">
              different disciplines
            </Link>
            , then check which evening and location you can get to regularly.
          </p>
          <h3 className="subheading">Ask the instructor</h3>
          <p>
            Look at the{" "}
            <Link href="/clubs" className="inline-link">
              club’s profile
            </Link>{" "}
            for a website or contact route. A simple message is enough. “I’m new
            to this. Which session would suit me, how much does it cost and do I
            need to book?”
          </p>
          <p>
            If you’re choosing a class for a child, check the minimum age and
            whether a parent or carer needs to stay. Ask about access to the
            venue if that would help you plan.
          </p>
          <h3 className="subheading">Fitness and experience</h3>
          <p>
            Tell the instructor how active you are and whether you’ve trained
            before. Ask how they introduce beginners to the group and whether
            you can take the first session at your own pace.
          </p>
          <h3 className="subheading">Clothing and equipment</h3>
          <p>
            Check what to wear and whether the club lends equipment before
            buying anything. Ask about footwear and bring water.
          </p>
        </div>
      </div>
      <section className="wrap section split border-t border-divider">
        <h2 className="heading">Your first evening</h2>
        <div className="reading prose-flow">
          <p>
            Confirm the start time and entrance with the club. Give yourself
            time to meet the instructor, get changed and find out where to put
            your things.
          </p>
          <p>
            A session might start with a warm-up, followed by a demonstration
            and time to practise individually or with a partner. If you’d prefer
            to watch first, ask the club before you travel. Arrangements vary.
          </p>
          <ActionLink href="/timetable">
            View timetable <ArrowRight aria-hidden size={20} />
          </ActionLink>
        </div>
      </section>
    </>
  );
}
