import type { Directory } from "../types/index";

const enso = "https://www.enso-jujitsu.co.uk/";
const classes = enso + "classes/";
const brief = {
  verification: "pending",
  publication: "draft",
  instructorApproval: "pending",
  source: { kind: "brief" },
} as const;

function clubWebsite(...urls: string[]) {
  return {
    verification: "verified",
    publication: "draft",
    instructorApproval: "pending",
    source: { kind: "club website", urls },
  } as const;
}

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
  ],
  clubs: [
    {
      ...brief,
      id: "shefford",
      slug: "shefford-muay-thai",
      name: "Shefford Muay Thai",
      workingName: true,
      disciplineIds: ["muay-thai"],
      venueIds: ["village-hall"],
      introduction:
        "An independent Muay Thai class in Shefford, Bedfordshire, meeting at a local village hall.",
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
  ],
  instructors: [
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
  ],
  venues: [
    {
      ...brief,
      id: "village-hall",
      name: "Local village hall",
      town: "Shefford",
    },
    {
      ...clubWebsite(classes),
      id: "all-saints",
      name: "All Saints Church Hall",
      town: "Clifton",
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
      venueId: "village-hall",
      instructorIds: ["micky"],
      ages: "All ages",
      ageNote:
        "Check the minimum age with the instructor before bringing a child.",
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
  ],
};
