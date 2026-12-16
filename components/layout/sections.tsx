import { ArrowRight, ArrowUp, CalendarDays, ChevronRight } from "lucide-react";
import { ActionLink } from "../ui/action";
import Link from "next/link";
import { Brand } from "../ui/brand";

export function Hero({
  disciplines,
  timetable,
}: {
  disciplines: string;
  timetable: string;
}) {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <p className="label ruled">Shefford &amp; Clifton, Bedfordshire</p>
          <h1 className="display">
            Martial arts. <span>Closer than you think.</span>
          </h1>
        </div>
        <div>
          <p className="intro">
            {/* Discover independent martial arts clubs in Shefford and Clifton. Explore each discipline and find a time to train. */}
            Discover martial arts on your doorstep. Explore independent clubs in Shefford and Clifton, find a class that suits you and take the first step.
          </p>
          <div className="actions">
            <ActionLink href={disciplines}>
              Explore disciplines <ArrowRight aria-hidden size={20} />
            </ActionLink>
            <ActionLink variant="text" href={timetable}>
              <CalendarDays aria-hidden size={19} /> View timetable
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <p className="label">{label}</p>
      <h2 className="heading">{children}</h2>
    </div>
  );
}

export function Breadcrumbs({
  parents,
  current,
}: {
  parents: { href: string; label: string }[];
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="support flex flex-wrap items-center gap-3">
        {parents.map((item) => (
          <li key={item.href} className="flex items-center gap-3">
            <Link href={item.href} className="inline-link">
              {item.label}
            </Link>
            <ChevronRight size={16} aria-hidden />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export function PageIntro({
  title,
  parent,
  children,
}: {
  title: string;
  parent?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  const home = { label: "Home", href: "/" };
  return (
    <div className="wrap page-intro">
      <Breadcrumbs parents={parent ? [home, parent] : [home]} current={title} />
      <h1 className="title">{title}</h1>
      {children && <div className="intro">{children}</div>}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <Link href="/">
            <Brand />
          </Link>
          <p>
            Independent clubs in Shefford and Clifton, Bedfordshire. Each club
            sets its own fees and membership arrangements.
          </p>
          <nav aria-label="Footer">
            <Link href="/disciplines">Disciplines</Link>
            <Link href="/clubs">Clubs</Link>
            <Link href="/timetable">Timetable</Link>
            <Link href="/getting-started">Getting started</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <div className="footer-base">
          <small>© Shefford &amp; Clifton Martial Arts</small>
          <a href="#start">
            Back to top <ArrowUp size={18} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
