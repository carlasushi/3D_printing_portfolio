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
};

export type ScriptAccordion = {
  heading: string;
  subtitle: string;
  source: string;
  adjustableParameters: { name: string; description: string }[];
  runSteps: string[];
  note: string;
};

export type FdmCaseStudy = {
  projectTitle: string;
  description: string;
  printerSpecs: Specification[];
  optimizations: OptimizationBlock[];
  script: ScriptAccordion;
  evidence: EvidenceImage[];
  workflow: string;
  skills: string[];
};

export const cancerCrabFdmCaseStudy: FdmCaseStudy = {
  projectTitle: "Multi-Part Ceramic Mold Enclosure",
  description:
    "Fabrication of a three-component PLA mold enclosure for plaster mold production. The print workflow involved thin-wall construction, toolpath collision resolution, support optimization, and a heat-assisted demolding strategy.",
  printerSpecs: [
    { label: "Printer", value: "Prusa CORE One" },
    { label: "Printing process", value: "FDM (Fused Deposition Modeling)" },
    { label: "Slicer", value: "PrusaSlicer" },
    { label: "Material", value: "PLA" },
    { label: "Nozzle diameter", value: "0.4 mm" },
    { label: "Components", value: "Top / Left box / Right box" },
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
  script: {
    heading: "VIEW PYTHON SCRIPT",
    subtitle: "Blender Python · Procedural mold-box generation",
    source: blenderMoldBoxScript,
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
    },
    {
      label: "PRUSASLICER / SUPPORT STRATEGY",
      description:
        "Organic tree supports positioned beneath protruding registration features.",
    },
    {
      label: "FDM PRINT / PLA COMPONENTS",
      description: "Photograph of the three printed mold components.",
    },
    {
      label: "POST-PROCESSING / DEMOLDING",
      description:
        "Heat-assisted removal of the PLA enclosure after plaster curing.",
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
