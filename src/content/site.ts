export const site = {
  name: "Carla Paloma",
  tagline: "Digital fabrication / ceramics",
  description:
    "Portfolio of CAD, FDM mold work, and ceramic objects — from model to finished piece.",
};

export const navLinks = [
  { href: "/", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export type AboutSection = {
  heading: string;
  items: string[];
};

export const aboutPage = {
  title: "About",
  intro:
    "I’m an artist, educator, and digital fabricator working across 3D modeling, additive manufacturing, and ceramics.",
  body: [
    "I work with FDM and CAD on Bambu Lab and Prusa systems — modeling, slicing, calibration, and maintenance — and with resin on an Anycubic Photon Mono. Tools include Nomad Sculpt, Blender, FreeCAD, Bambu Studio, PrusaSlicer, and CHITUBOX, with a focus on tooling and multi-part molds for ceramic prototypes.",
    "Alongside fabrication, I’ve spent over a decade teaching, directing programs, and building collaborative studio communities. My ceramics practice covers kiln firing and maintenance, glaze making, and the day-to-day technical work that keeps a studio running.",
  ],
  sections: [
    {
      heading: "Ceramics",
      items: [
        "2026 — MELT STUDIO, ceramic brand in collaboration with FAB CAFE Kyoto",
        "2025–2026 — Ceramic instructor, Donoma Studio, Kyoto",
        "2025 — Artist in residence / ceramic training, Chinchin Studio, Tainan, Taiwan",
        "2020–2024 — Cosmic Order Ceramics, founder; collaboration with The WorkRoom, Proof Lab, and Good Earth, Mill Valley, CA. Studio technician work: kiln operation and maintenance, glaze formulation and testing, and day-to-day studio systems",
        "2023 — Artist in residence, Shun Yoshino Studio, Hiroshima",
        "2022–2023 — Ceramic instructor, Mill Valley Pottery Studio, Mill Valley, CA",
      ],
    },
    {
      heading: "Clay shows",
      items: [
        "2026–2027 — Preparing a show for FAB CAFE Kyoto (ongoing)",
        "Show — Donoma Studio, Kyoto (November 2025)",
        "Group show — Shun Yoshino Studio, Hiroshima (2024)",
        "Animal Spirits — Cosmic Order collection presented at Proof Lab, Mill Valley (2023)",
        "Odd Numbers — opening at The Workroom, Mill Valley (December 2022), featuring Cosmic Order Ceramics and local artists",
      ],
    },
    {
      heading: "Programs & curation",
      items: [
        "Founder & program manager — Varda Artists Residency, Sausalito, CA (2014–2021); international residency aboard the historic SS Vallejo; featured in Artsy and The New York Times",
        "Curator & program manager — N3 Art Lab, Yamaguchi, Japan (2011–2013); exhibitions and events with artists from Akiyoshidai International Artists Village and YCAM",
      ],
    },
    {
      heading: "Education",
      items: [
        "Postgraduate Diploma in Science, Psychology / cognitive neuroscience — Victoria University of Wellington, New Zealand (2014)",
        "BA, Applied Linguistics — Victoria University of Wellington (2011)",
        "BSc, Molecular Biology — University of Buenos Aires, Argentina (2000–2003)",
      ],
    },
    {
      heading: "Languages",
      items: [
        "Spanish — native",
        "English — fluent",
        "Japanese — conversational / JLPT N3–N2",
      ],
    },
  ] satisfies AboutSection[],
};
