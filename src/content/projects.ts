import type { FdmCaseStudy } from "@/content/fdm-case-study";
import { cancerCrabFdmCaseStudy } from "@/content/fdm-case-study";

export type MediaEmphasis = "primary" | "secondary" | "sole";

export type MediaFrame = {
  label: string;
  emphasis: MediaEmphasis;
};

export type SpecificationEntry = {
  text: string;
  href?: string;
};

export type Specification = {
  label: string;
  /** Leave unset until the real project value is known. */
  value?: string;
  /** Optional multi-part value (supports linked items). */
  entries?: SpecificationEntry[];
};

export type ModelAsset = {
  /** Public path to a GLB for the interactive viewer. */
  glb: string;
  /** Public path to the original STL download. */
  stl: string;
  /** Optional download filename hint for the browser. */
  stlFileName?: string;
  label?: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  frames: MediaFrame[];
  /** When set, replaces the primary 3D preview placeholder with an interactive viewer. */
  model?: ModelAsset;
  /** Rich FDM case study content for Section 02. */
  fdmCaseStudy?: FdmCaseStudy;
  specifications?: Specification[];
};

export type Project = {
  id: string;
  index: string;
  title: string;
  stages: ProcessStep[];
};

export const portfolio = {
  category: "DIGITAL FABRICATION / 3D PRINTING / CERAMICS",
  title: "CARLA PALOMA",
};

export const stage01Specifications: Specification[] = [
  {
    label: "Software",
    entries: [
      { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
      { text: "Blender", href: "https://www.blender.org" },
      { text: "FreeCAD", href: "https://www.freecad.org" },
      {
        text: "Formware (STL repair)",
        href: "https://www.formware.co/onlinestlrepair",
      },
    ],
  },
  { label: "File format", value: "glTF | STL | gcode" },
  { label: "Dimensions" },
];

/** Patch specification values by label without rewriting the whole list. */
export function withSpecificationValues(
  specifications: Specification[],
  values: Record<string, string>,
): Specification[] {
  return specifications.map((item) =>
    values[item.label] !== undefined ? { ...item, value: values[item.label] } : item,
  );
}

/** Shared four-stage template. Override values per project without rewriting layout. */
export function createProjectStages(
  overrides: Partial<Record<"01" | "02" | "03" | "04", Partial<ProcessStep>>> = {},
): ProcessStep[] {
  const stages: ProcessStep[] = [
    {
      number: "01",
      title: "STL MODEL",
      frames: [{ label: "3D model preview", emphasis: "primary" }],
      specifications: stage01Specifications,
    },
    {
      number: "02",
      title: "FDM PRINT",
      frames: [
        { label: "Photograph", emphasis: "primary" },
        { label: "Technical drawing or slicer screenshot", emphasis: "secondary" },
      ],
      specifications: [
        { label: "Printer model" },
        { label: "Slicer" },
        { label: "Filament material" },
        { label: "Layer height" },
        { label: "Infill" },
        { label: "Print duration" },
      ],
    },
    {
      number: "03",
      title: "PLASTER MOLD",
      frames: [{ label: "Image", emphasis: "sole" }],
    },
    {
      number: "04",
      title: "FINAL OBJECT",
      frames: [{ label: "Image", emphasis: "sole" }],
    },
  ];

  return stages.map((stage) => {
    const override = overrides[stage.number as "01" | "02" | "03" | "04"];
    if (!override) return stage;

    return {
      ...stage,
      ...override,
      frames: override.frames ?? stage.frames,
      model: override.model ?? stage.model,
      fdmCaseStudy: override.fdmCaseStudy ?? stage.fdmCaseStudy,
      specifications: override.specifications ?? stage.specifications,
    };
  });
}

/**
 * Add a project by appending another entry.
 * Use createProjectStages() and optionally pass specification values.
 */
export const projects: Project[] = [
  {
    id: "cancer-crab",
    index: "PROJECT 01",
    title: "CANCER CRAB",
    stages: createProjectStages({
      "01": {
        model: {
          glb: "/models/crab/crab.glb",
          stl: "/models/crab/crab.stl",
          stlFileName: "crab.stl",
          label: "Cancer Crab sculpture",
        },
        specifications: withSpecificationValues(stage01Specifications, {
          Dimensions: "X 62 mm | Y 67 mm | Z 17 mm",
        }),
      },
      "02": {
        frames: [],
        specifications: [],
        fdmCaseStudy: cancerCrabFdmCaseStudy,
      },
    }),
  },
];
