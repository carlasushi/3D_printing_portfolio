import type { Specification } from "@/content/projects";
import { blenderMoldBoxScript } from "@/content/blender-mold-box-script";

export type OptimizationDetail =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "specs"; items: string[] }
  | { type: "result"; text: string }
  | { type: "reference"; href: string; label: string }
  | { type: "script" };

export type OptimizationBlock = {
  number: string;
  title: string;
  /** One-line signal shown on the closed accordion row. */
  summary: string;
  details: OptimizationDetail[];
};

export type EvidenceImage = {
  label: string;
  description: string;
  imageHref?: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
};

export type ScriptAccordion = {
  heading: string;
  subtitle: string;
  source: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
  adjustableParameters: { name: string; description: string }[];
  runSteps: string[];
  note: string;
};

export type ProjectOverview = {
  summary: string;
  workflow: string;
};

export type PlasterMoldProduction = {
  title: string;
  summary: string;
  process: string;
  referenceHref: string;
  referenceLabel: string;
  imageHref: string;
  imageLabel: string;
};

export type FdmCaseStudy = {
  projectTitle: string;
  overview: ProjectOverview;
  printerSpecs: Specification[];
  optimizations: OptimizationBlock[];
  plasterMoldProduction: PlasterMoldProduction;
  script: ScriptAccordion;
  evidence: EvidenceImage[];
  workflow: string;
  skills: string[];
};

export const cancerCrabFdmCaseStudy: FdmCaseStudy = {
  projectTitle: "Multi-Part Ceramic Mold Enclosure",
  overview: {
    summary:
      "Three-component PLA mold enclosure for plaster mold production.",
    workflow:
      "Blender Python · STL preparation · PrusaSlicer · FDM print · Heat-assisted demold",
  },
  printerSpecs: [
    { label: "Printer", value: "Prusa CORE One" },
    { label: "Printing process", value: "FDM" },
    { label: "Slicer", value: "PrusaSlicer" },
    { label: "Material", value: "PLA" },
    { label: "Nozzle diameter", value: "0.4 mm" },
    { label: "Components", value: "3-part mold box" },
  ],
  optimizations: [
    {
      number: "01",
      title: "G-code collision resolution",
      summary: "Toolpath collisions from overlapping supports and brims",
      details: [
        {
          type: "paragraph",
          text: "G-code toolpath collision warnings from overlapping organic support bases and brims during automatic arrangement.",
        },
        {
          type: "bullets",
          items: [
            "Minimum part spacing set to 10–15 mm",
            "Rotational nesting for component orientation",
            "All three mold components on one build plate",
            "Verified toolpaths no longer intersect",
            "Brim disabled after confirming sufficient first-layer contact",
            "Reduced filament use and edge cleanup",
          ],
        },
        {
          type: "result",
          text: "Three mold components arranged on one build plate without toolpath collisions.",
        },
      ],
    },
    {
      number: "02",
      title: "Thin-wall construction",
      summary: "0.8 mm walls · Blender Python mold box",
      details: [
        {
          type: "bullets",
          items: [
            "Hollow PLA mold box with 0.8 mm walls",
            "Blender Python script generates the geometry",
            "0.4 mm nozzle · thin wall kept printable and removable",
          ],
        },
        {
          type: "reference",
          href: "https://digitalfire.com/glossary/0.8mm+thickness",
          label: "digitalfire.com — 0.8 mm thickness",
        },
        { type: "script" },
      ],
    },
    {
      number: "03",
      title: "Support strategy and surface preservation",
      summary: "Selective tree supports · mold-contact faces clear",
      details: [
        {
          type: "bullets",
          items: [
            "Mold-contact surfaces kept free of supports",
            "Organic tree supports only under protruding registration features",
            "Supports limited to overhangs that risk deformation",
          ],
        },
      ],
    },
    {
      number: "04",
      title: "Support interface tuning",
      summary: "Top contact Z distance 0.17 mm → 0.20 mm",
      details: [
        {
          type: "paragraph",
          text: "PrusaSlicer top contact Z distance adjusted from 0.17 mm to 0.20 mm for easier support release at registration features.",
        },
      ],
    },
  ],
  plasterMoldProduction: {
    title: "Plaster Mold Production",
    summary: "Sacrificial PLA enclosure for Plaster No. 1; removed with controlled heat after curing.",
    process: "PLA enclosure → Plaster No. 1 → Curing → Heat-assisted removal",
    referenceHref: "https://digitalfire.com/typecode/3mm",
    referenceLabel: "digitalfire.com/typecode/3mm",
    imageHref: "/images/fdm/plaster-molds.png",
    imageLabel: "Plaster molds from sacrificial PLA enclosures",
  },
  script: {
    heading: "PYTHON SCRIPT",
    subtitle: "Blender Python · Procedural mold-box generation",
    source: blenderMoldBoxScript,
    downloadHref: "/scripts/blender_mold_box.py",
    downloadFileName: "blender_mold_box.py",
    downloadLabel: "DOWNLOAD BLENDER MOLD BOX .PY",
    adjustableParameters: [
      { name: "wall_thickness", description: "side-wall thickness." },
      { name: "outer_x", description: "outer width." },
      { name: "outer_y", description: "outer depth." },
      { name: "outer_z", description: "outer height." },
    ],
    runSteps: [
      "Open Blender.",
      "Go to the Scripting workspace.",
      "Create a new text block.",
      "Paste the copied script.",
      "Click Run Script.",
    ],
    note: "Generates a hollow, open-bottom box via Boolean Difference. Scene units must be read as millimeters on export.",
  },
  evidence: [
    {
      label: "PRUSASLICER / BUILD PLATE",
      description:
        "Three mold components arranged on the Prusa CORE One build plate.",
      imageHref: "/images/fdm/prusaslicer-build-plate.jpg",
      downloadHref: "/models/crab/crab_mold_3_parts.bgcode",
      downloadFileName: "crab_mold_3_parts.bgcode",
      downloadLabel: "DOWNLOAD CRAB MOLD 3 PARTS BGCODE",
    },
  ],
  workflow:
    "Blender Python → STL preparation → PrusaSlicer → FDM print → Heat-assisted demold",
  skills: [
    "Blender Python scripting",
    "Procedural geometry generation",
    "FDM print preparation",
    "G-code toolpath inspection",
    "Multi-part build-plate arrangement",
    "Support optimization",
    "Thin-wall fabrication",
    "Post-processing and demolding",
  ],
};
