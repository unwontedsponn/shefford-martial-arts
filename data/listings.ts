import type { Directory } from "../types/index";

const enso = "https://www.enso-jujitsu.co.uk/";
const classes = enso + "classes/";
const jrm = "https://www.jrmtkd.co.uk/";
const tagb = "https://www.sheffordtaekwondo.co.uk/";
const jksk = "https://sites.google.com/view/jkskkarate/home";
const atsk = "https://www.atsk.co.uk/clubs";
const wing = "https://williamwongwingchun.weebly.com/";
const taiChi = "https://www.sheffordtaichi.org/";
const taiClasses = taiChi + "classes/classes-in-shefford/";
const krusader = "https://www.krusader.co.uk/classes/";
const hall = "https://sheffordcommunityhall.co.uk/What's%20On.html";
const activities = "https://sheffordcommunityhall.co.uk/events-info.html";
const stma = "https://www.stma.info/activities";
const brief = {
  verification: "pending",
  publication: "draft",
  instructorApproval: "pending",
  source: { kind: "brief", urls: [activities] },
} as const;

function clubWebsite(...urls: string[]) {
  return {
    verification: "verified",
    publication: "draft",
    instructorApproval: "pending",
    source: { kind: "club website", urls },
  } as const;
}

const tagbSource = clubWebsite(
  tagb,
  stma,
  "https://tagb.biz/directory-tagb_schools/listing/shefford-tagb-taekwondo/",
);
const jrmSource = clubWebsite(
  jrm,
  jrm + "main-school",
  jrm + "little-dragons",
  jrm + "affiliations",
  jrm + "faq",
);
const wingSource = clubWebsite(wing, wing + "faq.html");
const sunday = {
  ...clubWebsite(jrm + "main-school", hall, activities),
  clubId: "itf",
  disciplineId: "taekwondo",
  instructorIds: ["marshall"],
  venueId: "community",
  day: "Sunday" as const,
};
const griffin = {
  ...tagbSource,
  clubId: "tagb",
  disciplineId: "taekwondo",
  instructorIds: ["griffin"],
  ages: "Ages 5+",
  level: "All abilities",
};
const chen = {
  ...clubWebsite(taiClasses),
  clubId: "tai-chi",
  disciplineId: "tai-chi",
  instructorIds: ["deavin"],
  venueId: "community",
};
const meppershall = {
  ...clubWebsite(krusader),
  clubId: "krusader",
  disciplineId: "muay-thai",
  instructorIds: [],
  venueId: "meppershall",
  level: "All levels",
};

export const listings: Directory = {
  disciplines: [
    {
      id: "muay-thai",
      slug: "muay-thai",
      name: "Muay Thai",
      origin: "Thailand",
      description:
        "A Thai striking art that brings together footwork, rhythm and close-range practice.",
      background:
        "Often called Thai boxing, Muay Thai grew out of Thailand’s regional fighting traditions. Today it’s practised both as a ring sport and as a way to train recreationally.",
      practice:
        "A class might move from shadowboxing to rounds on pads or bags. Partner exercises often focus on timing and distance. Some schools also include clinch work, where partners practise moving at close quarters.",
      newcomer:
        "You might start by learning a stance and getting used to moving around the floor before trying a short sequence on pads. Ask the instructor how they introduce partner work and what equipment you’ll need.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [
          "https://muaythai.sport/about-muaythai/history-of-muaythai/",
          "https://www.warriorcombatgym.co.uk/classes/muay-thai",
        ],
      },
    },
    {
      id: "ju-jitsu",
      slug: "ju-jitsu",
      name: "Japanese Ju Jitsu",
      origin: "Japan",
      description:
        "A Japanese martial art that explores balance, movement and control through paired practice.",
      background:
        "Ju Jitsu developed in Japan across a number of schools. Its roots lie in the close-quarter methods studied by the samurai. Different schools have kept different parts of that tradition alive.",
      practice:
        "Students often take turns working through a movement with a partner. A session might include learning to fall, practising throws or exploring how a change of balance affects a hold.",
      newcomer:
        "An instructor may demonstrate a movement before you try it slowly with a partner. You can ask how the class introduces falling and how partners work together when they have different levels of experience.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [enso + "ju-jitsu/", "https://shofukan.uk/newcomers/"],
      },
    },
    {
      id: "taekwondo",
      slug: "taekwondo",
      name: "Taekwondo",
      origin: "Korea",
      description:
        "A Korean art combining dynamic kicks, footwork and patterns of movement.",
      background:
        "Taekwondo took shape in Korea in the twentieth century. Schools around the world follow different syllabuses, with their own patterns and grading systems.",
      practice:
        "A pattern is a set sequence you practise on your own. A class might also include stretching, pad work and partner exercises to develop timing.",
      newcomer:
        "Expect to spend time on balance and coordination. Ask which group suits your age and experience, especially if you’ve trained with a different association.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [
          jrm + "main-school",
          "https://itftkd.sport/about-us/overview-of-itf-taekwon-do/",
        ],
      },
    },
    {
      id: "karate",
      slug: "karate",
      name: "Karate",
      origin: "Okinawa, Japan",
      description:
        "Karate develops posture and precision through repeated basics, set sequences and partner practice.",
      background:
        "Karate developed in Okinawa and spread to mainland Japan. Shotokan is one of its styles, closely associated with the teaching of Gichin Funakoshi.",
      practice:
        "You might hear three Japanese terms. Kihon means practising the basics, kata links movements into a sequence and kumite involves working with a partner.",
      newcomer:
        "A first class might cover how to stand, step and turn with the group. Ask whether beginners join an existing class or start separately.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [
          "https://www.britishkaratefederation.com/about_us/history_of_karate.html",
          atsk,
          jksk,
        ],
      },
    },
    {
      id: "wing-chun",
      slug: "wing-chun",
      name: "Wing Chun Kung Fu",
      origin: "China",
      description:
        "A close-range Chinese art that explores posture, economy of movement and sensitivity to a partner.",
      background:
        "Wing Chun is a southern Chinese style of kung fu. Hong Kong became an important centre for the art, with several teaching traditions spreading overseas.",
      practice:
        "Individual sequences, known as forms, give students time to notice small changes in position. In paired practice such as chi sao, partners learn to feel changes in pressure through touch.",
      newcomer:
        "The first form often begins in one place. Ask how the instructor introduces partner work and how much of the class is spent on individual practice.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [wing, wing + "curriculum.html", wing + "wing-chun.html"],
      },
    },
    {
      id: "tai-chi",
      slug: "tai-chi",
      name: "Tai Chi",
      origin: "China",
      description:
        "A Chinese martial art that uses flowing sequences to explore balance, relaxation and changes of weight.",
      background:
        "Tai Chi, also called Taijiquan, developed in China. Chen style is one of several traditions, known for its circular movements and changes of pace.",
      practice:
        "A class may start with gentle loosening exercises. Students often repeat short sections of a longer sequence, called a form, before joining them together.",
      newcomer:
        "You can follow a few movements at a time. Ask which class introduces the form and what footwear works best on the hall floor.",
      verification: "pending",
      publication: "draft",
      source: {
        kind: "editorial",
        urls: [
          "https://ich.unesco.org/en/RL/tai-chi-shadowboxing-00424",
          taiChi + "classes/faqs/",
          taiClasses,
        ],
      },
    },
  ],
  clubs: [
    {
      ...brief,
      id: "shefford",
      slug: "shefford-muay-thai",
      name: "Shefford Muay Thai",
      workingName: true,
      disciplineIds: ["muay-thai"],
      venueIds: ["community"],
      introduction:
        "An independent Muay Thai class in Shefford, Bedfordshire, meeting on Monday evenings at Shefford Community Hall.",
    },
    {
      ...clubWebsite(enso, classes, enso + "ju-jitsu/"),
      id: "enso",
      slug: "enso-ju-jitsu",
      name: "Enso Ju Jitsu",
      disciplineIds: ["ju-jitsu"],
      venueIds: ["all-saints"],
      website: enso,
      introduction:
        "Enso brings traditional Japanese Ju Jitsu and contemporary self-defence practice together in Clifton, Bedfordshire.",
      pricing: "Your first session is free.",
      firstVisit:
        "You’re welcome to watch before joining in. If you’d like to train, a T-shirt and tracksuit bottoms are fine. Bring water. The group uses the first and last 15 minutes to change and help with the mats.",
    },
    {
      ...jrmSource,
      id: "itf",
      slug: "shefford-itf-taekwondo",
      name: "Shefford ITF Taekwondo",
      disciplineIds: ["taekwondo"],
      venueIds: ["community"],
      website: jrm,
      introduction:
        "Joint Royston and Melbourn Taekwon-Do teaches ITF-style Taekwondo in Shefford on Sundays. The school belongs to the Unified Taekwon-Do Association and UKITF.",
      pricing:
        "The first lesson is free. The school lists £25 a month for one person training once a week.",
      firstVisit:
        "You can watch a lesson or take part. Ask the school which Sunday group to try.",
    },
    {
      ...tagbSource,
      id: "tagb",
      slug: "shefford-tagb-taekwondo",
      name: "Shefford TAGB Taekwondo",
      disciplineIds: ["taekwondo"],
      venueIds: ["stma", "campton"],
      website: tagb,
      introduction:
        "Samantha Griffin’s club trains in Campton and Shefford. The club belongs to the Tae Kwon-Do Association of Great Britain (TAGB) and welcomes families and beginners.",
      firstVisit:
        "Contact the club to choose a trial session. Wear loose sports clothes and bring a drink. You can try the class without a uniform.",
    },
    {
      ...clubWebsite(jksk, jksk + "/contact-us"),
      id: "jksk",
      slug: "jksk-karate",
      name: "JKSK Karate",
      disciplineIds: ["karate"],
      venueIds: ["stma"],
      website: jksk,
      introduction:
        "Jishin-Kai Shotokan Karate runs a Monday class in Shefford where juniors of different grades train together.",
      firstVisit:
        "Contact JKSK in advance to arrange a free trial for your child.",
    },
    {
      ...clubWebsite(atsk),
      id: "atsk",
      slug: "atsk-shefford-karate",
      name: "ATSK Shefford Karate",
      disciplineIds: ["karate"],
      venueIds: ["methodist"],
      website: atsk,
      introduction:
        "The Shefford branch of ATSK teaches traditional Shotokan Karate to children and adults at the Methodist Church Hall.",
      firstVisit:
        "Ask the club about joining the Monday class and the current family discounts.",
    },
    {
      ...wingSource,
      id: "wing",
      slug: "william-wong-wing-chun",
      name: "William Wong Wing Chun",
      disciplineIds: ["wing-chun"],
      venueIds: ["methodist"],
      website: wing,
      introduction:
        "William Wong Wing Chun Academy teaches the Hong Kong tradition of Wing Chun through the Jiu Wan lineage in Shefford.",
      pricing:
        "The academy offers a free trial, then £8 a lesson or £30 for four.",
      firstVisit:
        "Contact the academy before coming along. A uniform is optional.",
    },
    {
      ...clubWebsite(taiChi, taiClasses, taiChi + "classes/faqs/"),
      id: "tai-chi",
      slug: "shefford-tai-chi",
      name: "Shefford Tai Chi",
      disciplineIds: ["tai-chi"],
      venueIds: ["community"],
      website: taiChi,
      introduction:
        "Ian Deavin teaches Chen-style Tai Chi at Shefford Community Hall. Sunday’s mixed class has different finishing times for beginners and senior students.",
      firstVisit:
        "The Monday afternoon group focuses on exercises and the beginnings of the form. Wear warm, loose clothing and flat-soled trainers.",
    },
    {
      ...clubWebsite(krusader, "https://www.krusader.co.uk/"),
      id: "krusader",
      slug: "krusader-martial-arts",
      name: "Krusader Martial Arts",
      disciplineIds: ["muay-thai"],
      venueIds: ["meppershall"],
      website: krusader,
      introduction:
        "Krusader’s Meppershall group meets twice a week for Muay Thai at the village hall on Walnut Tree Way.",
      firstVisit:
        "Select Meppershall on Krusader’s timetable to ask about your first group lesson.",
      pricing:
        "The first lesson costs £10, credited towards membership if you join. Weekly training costs £45 a month and unlimited classes cost £55 a month.",
    },
  ],
  instructors: [
    {
      ...clubWebsite(jksk + "/instructors", stma),
      id: "tan",
      name: "Sensei Gabriel Tan",
      clubIds: ["jksk"],
    },
    { ...brief, id: "micky", name: "Micky Marcantonio", clubIds: ["shefford"] },
    {
      ...clubWebsite(enso),
      id: "lee",
      name: "Lee Alexander Renshi",
      clubIds: ["enso"],
      grade: "Yondan (4th Dan)",
      biography:
        "Lee has practised Ju Jitsu since 2005. His experience also includes Aikido, Judo and Iaido.",
    },
    {
      ...jrmSource,
      id: "marshall",
      name: "Dr Jonathan Marshall",
      clubIds: ["itf"],
    },
    {
      ...tagbSource,
      id: "griffin",
      name: "Samantha Griffin",
      clubIds: ["tagb"],
    },
    {
      ...clubWebsite(atsk),
      id: "stark",
      name: "Sensei Stark",
      clubIds: ["atsk"],
    },
    { ...wingSource, id: "wong", name: "William Wong", clubIds: ["wing"] },
    {
      ...clubWebsite(taiChi + "contact/about/", taiClasses),
      id: "deavin",
      name: "Ian Deavin",
      clubIds: ["tai-chi"],
    },
  ],
  venues: [
    {
      ...clubWebsite(classes),
      id: "all-saints",
      name: "All Saints Church Hall",
      town: "Clifton",
    },
    {
      ...clubWebsite(taiClasses, jrm + "little-dragons", hall),
      id: "community",
      name: "Shefford Community Hall",
      town: "Shefford",
      address: "60 High Street, Shefford SG17 5AX",
    },
    {
      ...clubWebsite(tagb, jksk, stma),
      id: "stma",
      name: "Shefford Town Memorial Association",
      town: "Shefford",
      address: "10 Hitchin Road, Shefford SG17 5JA",
    },
    {
      ...clubWebsite(
        tagb,
        "https://camptonandchicksands-pc.gov.uk/village-hall/",
      ),
      id: "campton",
      name: "Campton Village Hall",
      town: "Campton",
      address: "Gravenhurst Road, Campton SG17 5NY",
    },
    {
      ...clubWebsite(atsk, wing),
      id: "methodist",
      name: "Shefford Methodist Church Hall",
      town: "Shefford",
      address: "Ampthill Road, Shefford",
    },
    {
      ...clubWebsite(krusader, "https://www.meppershallvillagehall.co.uk/"),
      id: "meppershall",
      name: "Meppershall Village Hall",
      town: "Meppershall",
      address: "Walnut Tree Way, Meppershall SG17 5AB",
    },
  ],
  sessions: [
    {
      ...brief,
      id: "shefford-monday",
      day: "Monday",
      start: "18:30",
      end: "19:30",
      clubId: "shefford",
      disciplineId: "muay-thai",
      venueId: "community",
      instructorIds: ["micky"],
      note: "The finish time is provisional. Check the time and minimum age with Micky before visiting.",
    },
    {
      ...clubWebsite(classes, enso),
      id: "enso-tuesday",
      day: "Tuesday",
      start: "19:30",
      end: "21:30",
      training: { start: "19:45", end: "21:15" },
      clubId: "enso",
      disciplineId: "ju-jitsu",
      venueId: "all-saints",
      instructorIds: ["lee"],
      ages: "All ages and abilities",
      level: "No previous experience needed",
    },
    {
      ...sunday,
      ...clubWebsite(jrm + "little-dragons"),
      id: "itf-dragons",
      start: "10:00",
      end: "10:45",
      ages: "Ages 4–8",
      level: "Little Dragons",
    },
    {
      ...sunday,
      id: "itf-beginners",
      start: "11:00",
      end: "11:45",
      level: "Beginners",
    },
    {
      ...sunday,
      id: "itf-advanced",
      start: "11:45",
      end: "12:30",
      level: "Advanced",
    },
    {
      ...griffin,
      id: "tagb-campton",
      day: "Monday",
      venueId: "campton",
      start: "18:00",
      end: "19:00",
    },
    {
      ...griffin,
      id: "tagb-early",
      day: "Wednesday",
      venueId: "stma",
      start: "18:00",
      end: "19:00",
    },
    {
      ...griffin,
      id: "tagb-late",
      day: "Wednesday",
      venueId: "stma",
      start: "19:00",
      end: "20:00",
    },
    {
      ...clubWebsite(jksk + "/contact-us", stma),
      id: "jksk-monday",
      day: "Monday",
      clubId: "jksk",
      disciplineId: "karate",
      venueId: "stma",
      instructorIds: ["tan"],
      start: "18:00",
      end: "19:00",
      ages: "Ages 7–16",
      level: "All grades",
    },
    {
      ...clubWebsite(atsk),
      id: "atsk-monday",
      day: "Monday",
      clubId: "atsk",
      disciplineId: "karate",
      venueId: "methodist",
      instructorIds: ["stark"],
      start: "18:30",
      end: "19:30",
      ages: "Ages 4+",
    },
    {
      ...wingSource,
      id: "wing-thursday",
      day: "Thursday",
      clubId: "wing",
      disciplineId: "wing-chun",
      venueId: "methodist",
      instructorIds: ["wong"],
      start: "19:30",
      end: "21:30",
    },
    {
      ...chen,
      id: "chen-monday",
      day: "Monday",
      start: "14:30",
      end: "16:00",
      level: "Exercises and beginners",
    },
    {
      ...chen,
      id: "chen-beginners",
      day: "Sunday",
      start: "18:30",
      end: "20:00",
      level: "Mixed class · beginners",
    },
    {
      ...chen,
      id: "chen-senior",
      day: "Sunday",
      start: "18:30",
      end: "21:00",
      level: "Mixed class · senior students",
    },
    {
      ...meppershall,
      id: "krusader-tuesday",
      day: "Tuesday",
      start: "19:30",
      end: "21:00",
    },
    {
      ...meppershall,
      id: "krusader-thursday",
      day: "Thursday",
      start: "19:15",
      end: "20:45",
    },
  ],
};
