import type { ImageMetadata } from "astro";
import konner from "../assets/oct2026/konner.webp";
import nichole from "../assets/oct2026/nichole.webp";
import jen from "../assets/dec2026/jen.webp";
import owen from "../assets/oct2026/owen-lonergan.webp";
import patrick from "../assets/oct2026/patrick-lucaci.webp";
import dynasty from "../assets/nov2026/dynasty.webp";
import elena from "../assets/nov2026/elena.webp";
import baker from "../../public/images/migrated/sedation-unnamed.png";
import { site } from "./site";

export interface TeamMember {
  image: ImageMetadata;
  name: string;
  role: string;
  href?: string;
  position?: string;
}

// Roster supplied by Pam on October 19, 2026; updated per Ashley on November 30, 2026; Jen headshot replaced per Ashley on December 2, 2026.
export const staff: TeamMember[] = [
  { image: konner, name: "Konner Lawson", role: "Patient Care Coordinator" },
  { image: nichole, name: "Nichole", role: "Patient Care Coordinator" },
  { image: elena, name: "Elena", role: "Registered Dental Hygienist" },
  { image: jen, name: "Jen", role: "Oral Surgery Assistant" },
];

export const surgeons: TeamMember[] = [
  { image: owen, name: "Dr. Owen Lonergan", role: "Oral Surgeon", href: site.surgeonProfilesUrl },
  { image: patrick, name: "Dr. Patrick Lucaci", role: "Oral Surgeon", href: site.surgeonProfilesUrl },
];

export const teamPortraits = [...staff, ...surgeons];

export interface PracticePerson extends TeamMember {
  key: string;
  group: string;
  doctor: boolean;
  crop?: 'tall' | 'patrick';
}
export const practicePeople: PracticePerson[] = [
  { key: 'elena', image: elena, name: 'Elena', role: 'Registered dental hygienist', group: 'chairside', doctor: false },
  { key: 'dynasty', image: dynasty, name: 'Dynasty', role: 'Dental assistant', group: 'chairside', doctor: false },
  { key: 'konner', image: konner, name: 'Konner Lawson', role: 'Patient care coordinator', group: 'front', doctor: false, crop: 'tall' },
  { key: 'nichole', image: nichole, name: 'Nichole', role: 'Patient care coordinator', group: 'front', doctor: false, crop: 'tall' },
  { key: 'jen', image: jen, name: 'Jen', role: 'Oral surgery assistant', group: 'surgery', doctor: false },
  { key: 'owen', image: owen, name: 'Dr. Owen Lonergan', role: 'Oral surgeon', group: 'surgery', doctor: true },
  { key: 'patrick', image: patrick, name: 'Dr. Patrick Lucaci', role: 'Oral surgeon', group: 'surgery', doctor: true, crop: 'patrick' },
  { key: 'baker', image: baker, name: 'Dr. Shaley Baker', role: 'Sedation dentist', group: 'doctors', doctor: true },
];
export const peopleByKey = Object.fromEntries(practicePeople.map(person => [person.key, person]));
