import { Hero, SectionTitle } from "@/components/layout/sections";
import { WeekOverview, WeeklyList } from "@/components/timetable";
import { DisciplineList } from "@/components/disciplines";
import { ClassFacts, ClubList } from "@/components/clubs";
import { Notice } from "@/components/ui/fields";
import { review } from "@/data/review";
import { classDetails, disciplineRows } from "@/lib/directory";
import { ReviewBar } from "./review-bar";
import { Reference } from "./reference";
import "./guide.css";

export default function Guide() {
  const classes = classDetails(review);
  const disciplines = disciplineRows(review, classes).map((row) => ({
    ...row,
    href: "#clubs",
  }));
  return (
    <>
      <ReviewBar />
      <div id="preview">
        <Hero disciplines="#disciplines" timetable="#timetable" />
      </div>
      <section className="wrap section pb-0 space-y-8" id="disciplines">
        <SectionTitle label="Component examples">Disciplines</SectionTitle>
        <Notice>
          Illustrative listings only. The club names, venues and times below are
          fictional.
        </Notice>
        <DisciplineList items={disciplines} />
      </section>
      <section className="wrap section space-y-6" id="clubs">
        <SectionTitle label="Example directory">Local clubs</SectionTitle>
        <p className="reading">
          Show each club once, even when it teaches more than one discipline or
          meets in several villages.
        </p>
        <ClubList clubs={review.clubs} classes={classes} example />
      </section>
      <section className="wrap section pt-0 space-y-6">
        <SectionTitle label="Club profiles">Class details</SectionTitle>
        <div className="profiles">
          {classes.map((details) => (
            <ClassFacts key={details.session.id} details={details} example />
          ))}
        </div>
      </section>
      <section className="wrap section pt-0 space-y-6" id="timetable">
        <SectionTitle label="Example timetable">Weekly training</SectionTitle>
        <p className="reading">
          The homepage pairs each discipline with its start times. The full
          timetable groups sessions by day and links directly to class details.
        </p>
        <WeekOverview classes={classes} />
        <WeeklyList classes={classes} example />
        <p className="label">Discipline page</p>
        <WeeklyList
          classes={classes.filter((row) => row.discipline.id === "mt")}
          compact
          example
        />
        <p className="label">Empty state</p>
        <WeeklyList classes={[]} />
      </section>
      <Reference />
    </>
  );
}
