import { ArrowRight, CalendarDays, MapPin, Menu } from "lucide-react";
import { Breadcrumbs, SectionTitle } from "@/components/layout/sections";
import { ActionLink, Button } from "@/components/ui/action";
import { Notice, TextField } from "@/components/ui/fields";

const palette = ["Ivory", "Stone", "Taupe", "Burgundy", "Ink"];

const roles = [
  "page",
  "surface",
  "secondary",
  "foreground",
  "muted",
  "accent",
  "on-accent",
  "hover",
  "pressed",
  "divider",
  "control",
  "focus",
  "success",
  "warning",
  "error",
];

const samples = [
  ["Display", "display", "The art of practice"],
  ["H1", "title", "Find your discipline"],
  ["H2", "heading", "Your first class"],
  ["Discipline", "discipline-name", "Muay Thai"],
  ["H3", "subheading", "Before you arrive"],
  ["H4", "minor", "What to bring"],
  ["H5", "small-heading", "Clothing and equipment"],
  ["H6", "caption-heading", "A note for beginners"],
];

export function Reference() {
  return (
    <div className="reference">
      <div className="reference-head">
        <div className="wrap">
          <p className="label">Style guide</p>
          <p className="title mt-4">Foundations &amp; components</p>
        </div>
      </div>
      <section
        id="colours"
        className="section wrap space-y-10 border-t border-divider"
      >
        <SectionTitle label="01 / Colour">Burgundy &amp; Ivory</SectionTitle>
        <ul className="swatches">
          {palette.map((name, index) => (
            <li key={name}>
              <div style={{ background: `var(--${name.toLowerCase()})` }} />
              <strong>{name}</strong>
              <p className="support">
                {["#F8F6F1", "#E8E0D7", "#B49A82", "#792F32", "#292522"][index]}
              </p>
            </li>
          ))}
        </ul>
        <h3 className="subheading">Semantic roles</h3>
        <ul className="roles">
          {roles.map((role) => (
            <li key={role}>
              <span style={{ background: `var(--${role})` }} />
              --{role}
            </li>
          ))}
        </ul>
        <p className="support">
          Reserve Taupe for decorative rules. Use Ink, Burgundy or muted text on
          light surfaces.
        </p>
      </section>
      <section
        id="layout"
        className="section wrap split border-t border-divider"
      >
        <SectionTitle label="02 / Structure">Layout &amp; motion</SectionTitle>
        <div className="space-y-8">
          <h3 className="subheading">Spacing scale</h3>
          <ul className="space-y-2">
            {[4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map((step) => (
              <li
                className="flex items-center gap-4 support tabular-nums"
                key={step}
              >
                <span className="w-14">{step}px</span>
                <span className="h-2 bg-accent" style={{ width: step }} />
              </li>
            ))}
          </ul>
          <dl className="specs">
            <div>
              <dt>Page / reading width</dt>
              <dd>80rem / 65ch</dd>
            </div>
            <div>
              <dt>Gutters / section spacing</dt>
              <dd>20–48px / 48–80px</dd>
            </div>
            <div>
              <dt>Guide section spacing</dt>
              <dd>40–64px</dd>
            </div>
            <div>
              <dt>Divider / control</dt>
              <dd>
                1px{" "}
                <span className="inline-block w-12 border-t border-divider align-middle" />{" "}
                / 1px{" "}
                <span className="inline-block w-12 border-t border-control align-middle" />
              </dd>
            </div>
            <div>
              <dt>Corner radius</dt>
              <dd>0px</dd>
            </div>
            <div>
              <dt>Colour transition</dt>
              <dd>180ms ease-out · off for reduced motion</dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        id="typography"
        className="section wrap border-t border-divider space-y-10"
      >
        <SectionTitle label="03 / Type">Typography</SectionTitle>
        <p className="reading">
          Barlow Condensed sets the display, page titles, major headings and
          discipline names. DM Sans carries smaller headings, class information,
          body copy and controls.
        </p>
        <dl>
          {samples.map(([label, style, text]) => (
            <div className="sample" key={label}>
              <dt className="support">{label}</dt>
              <dd className={style}>{text}</dd>
            </div>
          ))}
        </dl>
        <div id="reading" className="split">
          <p className="label">Reading example</p>
          <article className="reading space-y-6">
            <Breadcrumbs
              parents={[{ label: "Home", href: "#preview" }]}
              current="Getting started"
            />
            <h3 className="heading">Getting started</h3>
            <p className="intro">
              Your first visit is a chance to meet the instructor, see how the
              group practises and ask questions.
            </p>
            <p>
              Think about what you’d like from a class. You might enjoy
              practising with a partner, learning a sequence of movements or
              getting to know people nearby.
            </p>
            <p>
              Look through the{" "}
              <a className="inline-link" href="#disciplines">
                local disciplines
              </a>{" "}
              and ask the club which session would suit you. If you’re choosing
              a class for a child, check the age group and ask whether you can
              stay to watch.
            </p>
            <h4 className="minor">Before you set out</h4>
            <p>
              Check where to meet, what to wear and whether you need to bring
              anything. If you have any access requirements, ask the instructor
              about the venue.
            </p>
            <p className="support">
              Each club has its own arrangements for visitors.
            </p>
          </article>
        </div>
      </section>
      <section
        id="actions"
        className="wrap section split border-t border-divider"
      >
        <SectionTitle label="04 / Actions">Buttons &amp; links</SectionTitle>
        <div className="space-y-8">
          <div className="actions">
            <ActionLink href="#disciplines">
              Explore disciplines <ArrowRight aria-hidden size={20} />
            </ActionLink>
            <ActionLink variant="secondary" href="#timetable">
              View timetable
            </ActionLink>
            <ActionLink variant="text" href="#clubs">
              Find a club
            </ActionLink>
          </div>
          <p>
            Read about{" "}
            <a href="#reading" className="inline-link">
              your first visit
            </a>
            .
          </p>
          <h3 className="minor">Button states</h3>
          <ul className="flex flex-wrap gap-4">
            {["Default", "Hover", "Active", "Focus"].map((state) => (
              <li key={state}>
                <span
                  className="action primary"
                  data-state={state.toLowerCase()}
                >
                  {state}
                </span>
              </li>
            ))}
            <li>
              <Button disabled>Disabled</Button>
            </li>
          </ul>
          <h3 className="minor">Icons</h3>
          <div className="flex gap-6 text-accent" aria-hidden>
            <Menu />
            <CalendarDays />
            <MapPin />
            <ArrowRight />
          </div>
        </div>
      </section>
      <section
        id="controls"
        className="wrap section split border-t border-divider"
      >
        <SectionTitle label="05 / Feedback">Forms &amp; messages</SectionTitle>
        <div className="space-y-6">
          <Notice>These examples do not send or store information.</Notice>
          <TextField
            label="Discipline"
            id="example-discipline"
            autoComplete="off"
          />
          <TextField
            label="Town (error example)"
            id="example-town"
            error="Enter the name of a town."
            readOnly
          />
          <label className="flex gap-3 items-center min-h-11">
            <input className="size-5 accent-accent" type="checkbox" />
            Beginners’ classes only
          </label>
        </div>
      </section>
    </div>
  );
}
