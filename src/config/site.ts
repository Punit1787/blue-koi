export interface ProjectSlot {
  slot: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  live?: boolean;
}

export const SITE_CONFIG = {
  name: "BlueKoi",
  tagline: "Interactive 3D web, ripples, and quiet craft in sapphire and cobalt.",
  whatsappNumber: "",
  email: "",
  location: "",
};

export const PROJECTS: ProjectSlot[] = [
  {
    slot: "00",
    title: "BlueKoi Studio Site",
    kind: "3D Web · GLSL",
    year: "2026",
    summary: "Real-time 3D blue koi, falling maple leaves, and GLSL rippling water.",
    live: true,
  },
  {
    slot: "01",
    title: "Project Slot 01",
    kind: "Editable",
    year: "—",
    summary: "Replace with your real project title, role, and live link in src/config/site.ts.",
  },
  {
    slot: "02",
    title: "Project Slot 02",
    kind: "Editable",
    year: "—",
    summary: "Replace with your real project title, role, and live link in src/config/site.ts.",
  },
  {
    slot: "03",
    title: "Project Slot 03",
    kind: "Editable",
    year: "—",
    summary: "Replace with your real project title, role, and live link in src/config/site.ts.",
  },
];
