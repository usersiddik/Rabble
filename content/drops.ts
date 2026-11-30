/**
 * Drop mechanics. One live chapter, one on the way.
 */

export interface Drop {
  number: 1 | 2;
  code: string;
  name: string;
  status: "live" | "upcoming";
  /** ISO date. For upcoming drops, the countdown target. */
  date: string;
  pieces: number;
  tagline: string;
  blurb: string;
}

export const drops: Drop[] = [
  {
    number: 1,
    code: "DROP 01",
    name: "Signal",
    status: "live",
    date: "2026-10-03T10:00:00+05:30",
    pieces: 21,
    tagline: "The first broadcast.",
    blurb:
      "Twenty-one pieces: printed tees for him, her and both, and dresses from our partner label.",
  },
  {
    number: 2,
    code: "DROP 02",
    name: "Feedback",
    status: "upcoming",
    date: "2026-12-12T10:00:00+05:30",
    pieces: 3,
    tagline: "Louder on the way back.",
    blurb:
      "Three new pieces: an all-over Doodle Tee, a Camera Crew tee for her and a green tiered maxi. The waitlist gets the link an hour before anyone else.",
  },
];

export function currentDrop(): Drop {
  return drops.find((d) => d.status === "live") ?? drops[0];
}

export function nextDrop(): Drop | undefined {
  return drops.find((d) => d.status === "upcoming");
}

export function getDrop(number: 1 | 2): Drop | undefined {
  return drops.find((d) => d.number === number);
}
