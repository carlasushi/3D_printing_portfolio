import type { FdmCaseStudy } from "@/content/fdm-case-study";
import { cancerCrabFdmCaseStudy } from "@/content/fdm-case-study";

export type MediaEmphasis = "primary" | "secondary" | "sole";

export type MediaFrame = {
  label: string;
  emphasis: MediaEmphasis;
  imageHref?: string;
  caption?: string;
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
  /** Public path to an STL download (optional if downloading the GLB instead). */
  stl?: string;
  /** Optional download filename hint for the browser. */
  stlFileName?: string;
  /** Override download URL (defaults to stl, or glb when stl is unset). */
  downloadHref?: string;
  downloadFileName?: string;
  /** Link text for the file download. */
  downloadLabel?: string;
  label?: string;
};

/** Downloadable part drawing shown under the INPUT model / STL row. */
export type TechnicalDrawing = {
  number: string;
  title: string;
  /** Short part note visible under the title. */
  note?: string;
  imageHref?: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  frames: MediaFrame[];
  /** When set, replaces the primary 3D preview placeholder with an interactive viewer. */
  model?: ModelAsset;
  /** Extra model viewers + STL downloads shown under the primary DOWNLOAD STL. */
  additionalModels?: ModelAsset[];
  /** Optional one-line assembly context above technical drawings. */
  drawingsIntro?: string;
  /** Part drawings listed under the STL download (top → bottom assembly order). */
  technicalDrawings?: TechnicalDrawing[];
  /** Rich FDM case study content for Section 02. */
  fdmCaseStudy?: FdmCaseStudy;
  specifications?: Specification[];
};

/**
 * Repeatable project unit: collapsed browse row + expandable INPUT → PROCESS → OUTPUT matrix.
 * Add a project by appending another `createProject(...)` entry.
 */
export type Project = {
  id: string;
  index: string;
  title: string;
  /** One-line hook shown while collapsed — why someone should expand. */
  teaser: string;
  /** Compact signals under the teaser (material, process, place). */
  signals?: string[];
  /** Open on first load. Prefer one featured project. */
  defaultExpanded?: boolean;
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
  { label: "File format", value: "glTF | STL" },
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

/** Shared three-stage template. Override values per project without rewriting layout. */
export function createProjectStages(
  overrides: Partial<Record<"01" | "02" | "03", Partial<ProcessStep>>> = {},
): ProcessStep[] {
  const stages: ProcessStep[] = [
    {
      number: "01",
      title: "INPUT",
      frames: [{ label: "3D model preview", emphasis: "primary" }],
      specifications: stage01Specifications,
    },
    {
      number: "02",
      title: "PROCESS",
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
      title: "OUTPUT",
      frames: [{ label: "Image", emphasis: "sole" }],
    },
  ];

  return stages.map((stage) => {
    const override = overrides[stage.number as "01" | "02" | "03"];
    if (!override) return stage;

    return {
      ...stage,
      ...override,
      frames: override.frames ?? stage.frames,
      model: override.model ?? stage.model,
      additionalModels: override.additionalModels ?? stage.additionalModels,
      drawingsIntro: override.drawingsIntro ?? stage.drawingsIntro,
      technicalDrawings: override.technicalDrawings ?? stage.technicalDrawings,
      fdmCaseStudy: override.fdmCaseStudy ?? stage.fdmCaseStudy,
      specifications: override.specifications ?? stage.specifications,
    };
  });
}

type CreateProjectConfig = {
  id: string;
  index: string;
  title: string;
  teaser: string;
  signals?: string[];
  defaultExpanded?: boolean;
  stages?: Partial<Record<"01" | "02" | "03", Partial<ProcessStep>>>;
};

/** Factory: same INPUT → PROCESS → OUTPUT skeleton for every project. */
export function createProject({
  id,
  index,
  title,
  teaser,
  signals,
  defaultExpanded = false,
  stages,
}: CreateProjectConfig): Project {
  return {
    id,
    index,
    title,
    teaser,
    signals,
    defaultExpanded,
    stages: createProjectStages(stages),
  };
}

/**
 * Portfolio list. Append the next object with `createProject(...)`.
 * Collapsed rows browse the catalog; expand to open the full matrix.
 */
export const projects: Project[] = [
  createProject({
    id: "cancer-crab",
    index: "PROJECT 01",
    title: "CRAB",
    teaser: "Cone 10 glazed porcelain from a three-part PLA mold enclosure.",
    signals: ["Kyoto", "Thin-wall 0.8 mm", "Heat-assisted demold"],
    stages: {
      "01": {
        model: {
          glb: "/models/crab/crab.glb",
          stl: "/models/crab/crab.stl",
          stlFileName: "crab.stl",
          downloadLabel: "DOWNLOAD CRAB STL",
          label: "Cancer Crab sculpture",
        },
        additionalModels: [
          {
            glb: "/models/crab/cancer-5.glb",
            stl: "/models/crab/cancer-5.stl",
            stlFileName: "cancer-5.stl",
            downloadLabel: "DOWNLOAD 3 PART MOLD STL",
            label: "Cancer 5",
          },
        ],
        specifications: [
          {
            label: "Software",
            entries: [
              { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
              { text: "Blender", href: "https://www.blender.org" },
              {
                text: "Formware (STL repair)",
                href: "https://www.formware.co/onlinestlrepair",
              },
            ],
          },
          { label: "File format", value: "glTF | STL" },
        ],
      },
      "02": {
        frames: [],
        specifications: [],
        fdmCaseStudy: cancerCrabFdmCaseStudy,
      },
      "03": {
        frames: [
          {
            label: "CRAB SCULPTURE STUDY",
            emphasis: "sole",
            imageHref: "/images/crab/crab-sculpture-study.jpg",
            caption:
              "RESULT: GLAZED FINISHED PIECE\n△10: 1285°C | 2345°F\nKYOTO, JAPAN",
          },
        ],
      },
    },
  }),
  createProject({
    id: "doll",
    index: "PROJECT 02",
    title: "DOLL",
    teaser: "Articulated porcelain body — mold geometry scaffolded, matrix pending.",
    signals: ["Slip cast", "Multi-part mold", "Placeholder"],
    stages: {
      "01": {
        frames: [{ label: "Doll sculpt preview", emphasis: "primary" }],
        specifications: stage01Specifications,
      },
      "02": {
        frames: [
          { label: "Mold / slicer evidence", emphasis: "primary" },
          { label: "Print arrangement", emphasis: "secondary" },
        ],
      },
      "03": {
        frames: [
          {
            label: "Finished porcelain",
            emphasis: "sole",
            caption: "Output study — content forthcoming.",
          },
        ],
      },
    },
  }),
  createProject({
    id: "thermos",
    index: "PROJECT 03",
    title: "THERMOS",
    teaser: "Insulated vessel form — next in the mold-to-porcelain sequence.",
    signals: ["Vessel", "Mold enclosure", "Placeholder"],
    stages: {
      "01": {
        model: {
          glb: "/models/thermos/pour-lid-spikes.glb",
          stl: "/models/thermos/thermos.stl",
          stlFileName: "thermos.stl",
          downloadLabel: "DOWNLOAD THERMOS STL",
          label: "Thermos pour lid spikes",
        },
        drawingsIntro:
          "Four-part vessel · screw-on storage container at the base.",
        technicalDrawings: [
          {
            number: "01",
            title: "Top cap",
            note: "Pour lid / outer cap",
            downloadLabel: "DOWNLOAD DRAWING",
          },
          {
            number: "02",
            title: "Stopper cap",
            note: "Inner seal / pour control",
            downloadLabel: "DOWNLOAD DRAWING",
          },
          {
            number: "03",
            title: "Main body",
            note: "Vacuum insulation wall",
            downloadLabel: "DOWNLOAD DRAWING",
          },
          {
            number: "04",
            title: "Lower storage cap",
            note: "Screw-on bottom container",
            downloadLabel: "DOWNLOAD DRAWING",
          },
        ],
        specifications: [
          {
            label: "Software",
            entries: [
              { text: "FreeCAD", href: "https://www.freecad.org" },
              { text: "Nomad Sculpt", href: "https://nomadsculpt.com/manual/" },
              {
                text: "Formware (STL repair)",
                href: "https://www.formware.co/onlinestlrepair",
              },
            ],
          },
          { label: "File format", value: "glTF | STL" },
        ],
      },
      "02": {
        frames: [
          { label: "Mold / slicer evidence", emphasis: "primary" },
          { label: "Print arrangement", emphasis: "secondary" },
        ],
      },
      "03": {
        frames: [
          {
            label: "Finished porcelain",
            emphasis: "sole",
            caption: "Output study — content forthcoming.",
          },
        ],
      },
    },
  }),
];
