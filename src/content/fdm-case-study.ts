import type { Specification } from "@/content/projects";
import { blenderMoldBoxScript } from "@/content/blender-mold-box-script";

export type OptimizationDetail =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "specs"; items: string[] }
  | { type: "result"; text: string }
  | { type: "reference"; href: string; label: string }
  | { type: "script" }
  | {
      type: "download";
      label: string;
      href?: string;
      fileName?: string;
    };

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
  /** Lead media shown above print specs (build plate / slicer preview). */
  placement?: "lead" | "gallery";
};

export type ScriptAccordion = {
  heading: string;
  subtitle: string;
  source: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
  adjustableParameters: { name: string; description: string }[];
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
  imageHref?: string;
  imageLabel: string;
};

export type FdmCaseStudy = {
  projectTitle: string;
  overview: ProjectOverview;
  /** Optional override for the Print Specifications heading. */
  printerSpecsHeading?: string;
  /** Optional override for the Print Adjustments heading. */
  adjustmentsHeading?: string;
  printerSpecs: Specification[];
  optimizations: OptimizationBlock[];
  /** Standalone sliced-file download (shown under Print Adjustments, not as an accordion). */
  printFileDownload?: {
    label: string;
    href: string;
    fileName?: string;
  };
  plasterMoldProduction?: PlasterMoldProduction;
  script?: ScriptAccordion;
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

/** Scorpion porcelain path — tail + main body mold FDM (crab layout). */
export const scorpionPorcelainFdmCaseStudy: FdmCaseStudy = {
  projectTitle: "Scorpion Mold Prints",
  overview: {
    summary:
      "Two separate FDM prints — scorpion tail mold and main body mold — each as paired left/right PLA components on the Bambu Lab A1 mini. Same print settings for both.",
    workflow:
      "STL preparation · Bambu Studio · FDM print (tail + main body) · Support release · Plaster mold",
  },
  printerSpecsHeading: "Print Specifications — All Molds",
  printerSpecs: [
    { label: "Printer", value: "Bambu Lab A1 mini" },
    { label: "Slicer", value: "Bambu Studio" },
    { label: "Material", value: "PLA Basic" },
    { label: "Nozzle diameter", value: "0.4 mm" },
    { label: "Layer height", value: "0.08 mm" },
    { label: "Initial layer", value: "0.20 mm" },
    { label: "Walls", value: "2" },
    { label: "Infill", value: "15% Gyroid" },
    { label: "Prints", value: "Tail mold · Main body mold" },
    { label: "Components", value: "2 part molds per print" },
  ],
  optimizations: [
    {
      number: "01",
      title: "Paired mold components",
      summary: "Tail + main body · left/right STL pairs",
      details: [
        {
          type: "bullets",
          items: [
            "Two separate prints: tail mold and main body mold",
            "Each print is a left/right STL pair",
            "Both meshes checked for integrity",
            "Arranged upright on one build plate per print",
          ],
        },
      ],
    },
    {
      number: "02",
      title: "FDM printing",
      summary: "A1 mini · 0.08 mm · PLA Basic · same settings both molds",
      details: [
        {
          type: "specs",
          items: [
            "Same settings for tail mold and main body mold",
            "Bambu Lab A1 mini",
            "Bambu Studio",
            "PLA Basic",
            "0.4 mm nozzle",
            "0.08 mm layer height",
            "0.20 mm initial layer",
            "2 walls",
            "15% Gyroid infill",
          ],
        },
      ],
    },
    {
      number: "03",
      title: "Tree support strategy",
      summary: "Automatic tree supports · 5 mm branch · 2 mm diameter",
      details: [
        {
          type: "bullets",
          items: [
            "Automatic tree supports beneath projecting geometry",
            "Branch distance: 5 mm",
            "Branch diameter: 2 mm",
            "Applied to both tail and main body mold prints",
          ],
        },
      ],
    },
    {
      number: "04",
      title: "Support interface and release",
      summary: "2 interface layers · 0.20 mm first-layer gap",
      details: [
        {
          type: "bullets",
          items: [
            "2 top interface layers",
            "0.5 mm top interface spacing",
            "0.35 mm support/object XY distance",
            "0.20 mm first-layer gap",
            "Supports released easily after printing, without excessive cleanup",
          ],
        },
      ],
    },
  ],
  plasterMoldProduction: {
    title: "Plaster Mold Production",
    summary:
      "Sacrificial PLA enclosure for Plaster No. 1; removed with controlled heat after curing.",
    process: "PLA enclosure → Plaster No. 1 → Curing → Heat-assisted removal",
    referenceHref: "https://digitalfire.com/typecode/3mm",
    referenceLabel: "digitalfire.com/typecode/3mm",
    imageLabel: "Plaster molds from sacrificial PLA enclosures — forthcoming",
  },
  script: {
    heading: "PYTHON SCRIPT",
    subtitle: "Blender Python · Procedural mold-box generation",
    source: blenderMoldBoxScript,
    adjustableParameters: [
      { name: "wall_thickness", description: "side-wall thickness." },
      { name: "outer_x", description: "outer width." },
      { name: "outer_y", description: "outer depth." },
      { name: "outer_z", description: "outer height." },
    ],
    note: "Generates a hollow, open-bottom box via Boolean Difference. Scene units must be read as millimeters on export. Download forthcoming.",
  },
  evidence: [
    {
      label: "BAMBU STUDIO / BUILD PLATE — TAIL MOLD",
      description:
        "Left and right scorpion tail mold components arranged upright on the Bambu Lab A1 mini build plate.",
      imageHref: "/images/scorpion/bambu-studio-build-plate.jpg",
      downloadHref: "/models/scorpion/scorpion-tail-mold.gcode",
      downloadFileName: "scorpion-tail-mold.gcode",
      downloadLabel: "DOWNLOAD SCORPION TAIL GCODE",
    },
    {
      label: "BAMBU STUDIO / BUILD PLATE — MAIN BODY MOLD",
      description:
        "Left and right scorpion main body mold components arranged upright on the Bambu Lab A1 mini build plate.",
      imageHref: "/images/scorpion/bambu-studio-main-body-build-plate.jpg",
      downloadHref: "/models/scorpion/scorpion-main-body-mold.gcode",
      downloadFileName: "scorpion-main-body-mold.gcode",
      downloadLabel: "DOWNLOAD SCORPION MAIN BODY MOLD GCODE",
    },
  ],
  workflow:
    "STL preparation → Bambu Studio → FDM print (tail + main body) → Support release → Plaster mold",
  skills: [
    "FDM print preparation",
    "Multi-part build-plate arrangement",
    "Tree support strategy",
    "Support interface tuning",
    "Thin-wall fabrication",
    "Post-processing and demolding",
  ],
};

/** Scorpion resin path — MSLA / CHITUBOX (same documentation layout as FDM). */
export const scorpionResinCaseStudy: FdmCaseStudy = {
  projectTitle: "Resin Print",
  overview: {
    summary: "MSLA printing · Anycubic Photon Mono · CHITUBOX",
    workflow: "Hollow + drain · CHITUBOX supports · MSLA print · Cure",
  },
  printerSpecsHeading: "Print Setup",
  adjustmentsHeading: "Print Adjustments",
  printerSpecs: [
    { label: "Printer", value: "Anycubic Photon Mono" },
    { label: "Slicer", value: "CHITUBOX" },
    { label: "Resin", value: "Anycubic ABS-Like Resin+ (transparent)" },
    { label: "UV wavelength", value: "365–405 nm" },
    { label: "Layer height", value: "0.05 mm" },
    { label: "Normal exposure", value: "2 seconds" },
    { label: "Bottom exposure", value: "35 seconds" },
    { label: "Bottom layers", value: "6" },
    { label: "Lifting distance", value: "6 mm" },
    { label: "Estimated print time", value: "2 h 14 min 41 sec" },
    { label: "Resin volume", value: "3.417 ml" },
    { label: "Estimated weight", value: "3.759 g" },
  ],
  optimizations: [
    {
      number: "01",
      title: "Hollowing and drainage",
      summary: "Hollowed model · two drainage holes",
      details: [
        {
          type: "bullets",
          items: [
            "Model hollowed before slicing to reduce resin usage",
            "Two drainage holes added to allow uncured resin to escape from the internal cavity",
          ],
        },
      ],
    },
    {
      number: "02",
      title: "Island detection and support strategy",
      summary: "CHITUBOX islands · manual leg and tail supports",
      details: [
        {
          type: "bullets",
          items: [
            "Island detection performed in CHITUBOX",
            "Manual supports added to the legs and tail",
            "Supports positioned to stabilize delicate projecting geometry",
          ],
        },
      ],
    },
    {
      number: "03",
      title: "Exposure settings",
      summary: "2 s normal · 35 s bottom · 6 bottom layers",
      details: [
        {
          type: "bullets",
          items: [
            "Normal exposure: 2 seconds per regular layer",
            "Bottom exposure: 35 seconds for the first 6 layers to secure adhesion to the build plate",
            "Clear resin bottom exposure typically falls between 25–35 seconds; 35 s chosen for this print",
          ],
        },
      ],
    },
  ],
  printFileDownload: {
    label: "DOWNLOAD SCORPION.PWMO",
    href: "/models/scorpion/scorpion.pwmo",
    fileName: "scorpion.pwmo",
  },
  evidence: [
    {
      label: "CHITUBOX / MODEL AND SUPPORT PREVIEW",
      description:
        "Scorpion model with supports on the Anycubic Photon Mono build volume in CHITUBOX.",
      imageHref: "/images/scorpion/chitubox-support-preview.jpg",
      placement: "lead",
    },
  ],
  workflow: "Hollow + drain → CHITUBOX supports → MSLA print → Cure",
  skills: [
    "MSLA resin printing",
    "CHITUBOX slicing",
    "Model hollowing and drainage",
    "Island detection",
    "Manual support placement",
    "Exposure tuning",
  ],
};
