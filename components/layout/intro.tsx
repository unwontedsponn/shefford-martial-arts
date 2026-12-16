import { ArrowRight } from "lucide-react";
import { ActionLink } from "../ui/action";

export function FirstVisit() {
  return (
    <section className="bg-secondary">
      <div className="wrap section split">
        <h2 className="heading">New to martial arts?</h2>
        <div className="reading space-y-4">
          <p className="intro">
            It’s fine to start with a few questions. Find out what to wear, how
            to choose a class and whether you can watch before joining in.
          </p>
          <ActionLink href="/getting-started" variant="text">
            Plan your first visit <ArrowRight aria-hidden size={20} />
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

export function Unlisted({ subject }: { subject: string }) {
  return (
    <div className="space-y-4">
      <p>
        We’re checking {subject} with local instructors before listing them
        here.
      </p>
      <ActionLink href="/getting-started" variant="text">
        Read the beginner guide <ArrowRight aria-hidden size={20} />
      </ActionLink>
    </div>
  );
}
