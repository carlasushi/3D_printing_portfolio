import type { Specification } from "@/content/projects";
import { blenderMoldBoxScript } from "@/content/blender-mold-box-script";

export type OptimizationDetail =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "specs"; items: string[] }
  | { type: "result"; text: string }
  | { type: "script" };

export type OptimizationBlock = {
  number: string;
  title: string;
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
      "A three-part PLA mold enclosure designed and fabricated for plaster mold production.",
    workflow:
      "Blender Python scripting · STL preparation · PrusaSlicer optimization · FDM printing · Heat-assisted demolding",
  },
  printerSpecs: [
    { label: "Printer", value: "Prusa CORE One" },
    { label: "Slicer", value: "PrusaSlicer" },
    { label: "Material", value: "PLA" },
    { label: "Nozzle diameter", value: "0.4 mm" },
  ],
  optimizations: [
    {
      number: "01",
      title: "G-code collision resolution",
      details: [
        {
          type: "paragraph",
          text: "Identified actual G-code toolpath collision warnings caused by overlapping organic support bases and brims during automatic arrangement.",
        },
        {
          type: "bullets",
          items: [
            "Adjusted minimum part spacing to 10–15 mm.",
            "Used rotational nesting to optimize component orientation.",
            "Reorganized all three mold components to fit on a single build plate.",
            "Verified that the resulting toolpaths no longer intersected.",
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
      details: [
        {
          type: "paragraph",
          text: "Generated hollow mold-box geometry using a Python script in Blender.",
        },
        {
          type: "paragraph",
          text: "The enclosure was designed with thin walls to balance structural rigidity during plaster pouring with ease of removal after curing.",
        },
        {
          type: "specs",
          items: [
            "Outer dimensions of the example box: 60 × 60 × 10 mm.",
            "Side-wall thickness: 0.8 mm.",
            "Top-wall thickness: approximately 0.75 mm.",
            "Open bottom.",
            "Printer nozzle diameter: 0.4 mm.",
          ],
        },
        {
          type: "paragraph",
          text: "The PLA enclosure was designed to be removed using controlled heat-gun application after the plaster had cured.",
        },
        { type: "script" },
      ],
    },
    {
      number: "03",
      title: "Support strategy and surface preservation",
      details: [
        {
          type: "paragraph",
          text: "Optimized support placement to protect important mold geometry.",
        },
        {
          type: "bullets",
          items: [
            "Kept mold-contact surfaces free of support structures to preserve surface quality.",
            "Applied organic tree supports selectively beneath protruding registration features.",
            "Used supports only where needed to prevent overhang deformation and preserve alignment geometry.",
          ],
        },
      ],
    },
    {
      number: "04",
      title: "Support interface tuning",
      details: [
        {
          type: "paragraph",
          text: "Adjusted PrusaSlicer's top contact Z distance from 0.17 mm to 0.20 mm.",
        },
        {
          type: "paragraph",
          text: "This increased separation at the support interface, making supports easier to detach while reducing the risk of damaging registration features.",
        },
      ],
    },
    {
      number: "05",
      title: "Build-plate adhesion optimization",
      details: [
        {
          type: "paragraph",
          text: "Disabled the brim after confirming sufficient first-layer contact with the build plate.",
        },
        {
          type: "paragraph",
          text: "This reduced unnecessary filament use and minimized post-print edge cleanup.",
        },
      ],
    },
  ],
  plasterMoldProduction: {
    title: "Plaster Mold Production",
    summary:
      "The three printed PLA components form a sacrificial enclosure for plaster mold production. Plaster No. 1 is poured into the enclosure and left to set. Once hardened, the PLA is softened with a heat gun and carefully removed, revealing the plaster mold.",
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
    downloadLabel: "DOWNLOAD PYTHON SCRIPT",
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
    note: "The script generates a hollow, open-bottom box using a Boolean Difference operation. Change the parameters to generate different box dimensions.\n\nImportant: Blender's scene units must be interpreted as millimeters when exporting the model for physical fabrication.",
  },
  evidence: [
    {
      label: "PRUSASLICER / BUILD PLATE",
      description:
        "Three mold components arranged on the Prusa CORE One build plate.",
      imageHref: "/images/fdm/prusaslicer-build-plate.jpg",
      downloadHref: "/models/crab/crab_mold_3_parts.bgcode",
      downloadFileName: "crab_mold_3_parts.bgcode",
      downloadLabel: "DOWNLOAD BGCODE",
    },
  ],
  workflow:
    "Blender Python scripting → STL preparation → PrusaSlicer arrangement and optimization → FDM printing → Heat-assisted demolding.",
  skills: [
    "Blender Python scripting",
    "Procedural geometry generation",
    "FDM print preparation",
    "G-code toolpath inspection",
    "Multi-part build-plate arrangement",
    "Support optimization",
    "Thin-wall fabrication",
    "Build-plate adhesion optimization",
    "Post-processing and demolding",
  ],
};
