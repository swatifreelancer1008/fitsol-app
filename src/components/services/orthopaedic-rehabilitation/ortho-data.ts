import {
  Activity,
  Bone,
  Accessibility,
  Footprints,
  HeartPulse,
  Move,
  type LucideIcon,
} from "lucide-react";

export type OrthoCareArea = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  heading: string;
  description: string;
  benefits: string[];
  focus: string;
  icon: LucideIcon;

  color: string;
  darkColor: string;
  lightColor: string;
  softColor: string;
  gradient: string;

  hotspots: {
    x: number;
    y: number;
  }[];
};

export const orthoCareAreas: OrthoCareArea[] = [
  // 01 — SPINE & BACK

  {
    id: "spine-back",
    number: "01",

    title: "Spine & back",
    subtitle: "Spinal health & mobility",

    heading: "Restore comfortable movement.",

    description:
      "Our personalised spine and back rehabilitation approach combines clinical assessment, movement retraining and therapeutic exercises to support spinal mobility, muscular strength and everyday function.",

    benefits: [
      "Back and neck pain rehabilitation",
      "Spinal mobility and flexibility",
      "Postural and movement retraining",
    ],

    focus: "Spinal health & functional movement",

    icon: Activity,

    color: "#149DDB",
    darkColor: "#0876A5",
    lightColor: "#A5DEF3",
    softColor: "#E5F4FC",

    gradient:
      "linear-gradient(135deg, #149DDB 0%, #087F91 100%)",

    hotspots: [
      { x: 50, y: 34 },
      { x: 50, y: 43 },
    ],
  },

  // 02 — SHOULDER & ELBOW

  {
    id: "shoulder-elbow",
    number: "02",

    title: "Shoulder & elbow",
    subtitle: "Upper-limb rehabilitation",

    heading: "Regain freedom of movement.",

    description:
      "Targeted shoulder and elbow rehabilitation designed to address joint stiffness, muscular weakness and movement limitations through individually planned therapeutic exercises and progressive rehabilitation.",

    benefits: [
      "Shoulder pain and stiffness",
      "Elbow and upper-limb rehabilitation",
      "Joint mobility and muscular strength",
    ],

    focus: "Upper-limb mobility & function",

    icon: Bone,

    color: "#089B92",
    darkColor: "#087F79",
    lightColor: "#A8E4D9",
    softColor: "#E1F5F2",

    gradient:
      "linear-gradient(135deg, #149DDB 0%, #089B92 100%)",

    hotspots: [
      { x: 34, y: 23 },
      { x: 66, y: 23 },
      { x: 27, y: 39 },
      { x: 73, y: 39 },
    ],
  },

  // 03 — HIP & PELVIS

  {
    id: "hip-pelvis",
    number: "03",

    title: "Hip & pelvis",
    subtitle: "Stability & functional movement",

    heading: "Move with greater confidence.",

    description:
      "Individualised hip and pelvic rehabilitation focused on improving mobility, muscular coordination, stability and functional movement, including rehabilitation following hip replacement surgery.",

    benefits: [
      "Hip pain and mobility limitations",
      "Hip replacement rehabilitation",
      "Walking and pelvic stability",
    ],

    focus: "Hip mobility & stability",

    icon: Accessibility,

    color: "#16A34A",
    darkColor: "#167344",
    lightColor: "#B6E6C5",
    softColor: "#E8F7ED",

    gradient:
      "linear-gradient(135deg, #089B92 0%, #16A34A 100%)",

    hotspots: [
      { x: 43, y: 51 },
      { x: 57, y: 51 },
    ],
  },

  // 04 — KNEE & LOWER LIMB

  {
    id: "knee-lower-limb",
    number: "04",

    title: "Knee & lower limb",
    subtitle: "Joint health & lower-limb function",

    heading: "Take the next step towards recovery.",

    description:
      "Progressive knee and lower-limb rehabilitation designed to support joint mobility, muscular strength, balance and functional independence following injury, musculoskeletal conditions or orthopaedic surgery.",

    benefits: [
      "Knee pain and joint stiffness",
      "Knee replacement rehabilitation",
      "Lower-limb strength and mobility",
    ],

    focus: "Joint health & functional recovery",

    icon: Move,

    color: "#149DDB",
    darkColor: "#0876A5",
    lightColor: "#A5DEF3",
    softColor: "#E5F4FC",

    gradient:
      "linear-gradient(135deg, #149DDB 0%, #089B92 100%)",

    hotspots: [
      { x: 42, y: 73 },
      { x: 58, y: 73 },
    ],
  },

  // 05 — ANKLE & FOOT

  {
    id: "ankle-foot",
    number: "05",

    title: "Ankle & foot",
    subtitle: "Balance & walking mechanics",

    heading: "Find your balance again.",

    description:
      "Our ankle and foot rehabilitation approach focuses on restoring mobility, improving muscular coordination and supporting balance, walking mechanics and comfortable everyday movement.",

    benefits: [
      "Ankle pain and stiffness",
      "Foot and ankle rehabilitation",
      "Balance and gait retraining",
    ],

    focus: "Balance, mobility & walking",

    icon: Footprints,

    color: "#089B92",
    darkColor: "#087F79",
    lightColor: "#A8E4D9",
    softColor: "#E1F5F2",

    gradient:
      "linear-gradient(135deg, #149DDB 0%, #16A34A 100%)",

    hotspots: [
      { x: 40, y: 91 },
      { x: 60, y: 91 },
    ],
  },

  // 06 — POST-OPERATIVE CARE

  {
    id: "post-operative",
    number: "06",

    title: "Post-operative care",
    subtitle: "Structured surgical recovery",

    heading: "Recover with a personalised plan.",

    description:
      "Specialist-led rehabilitation following orthopaedic surgery, with a progressive care plan adapted to your clinical condition, surgical precautions, physical abilities and individual recovery goals.",

    benefits: [
      "Post-surgical rehabilitation",
      "Progressive therapeutic exercises",
      "Restoration of everyday function",
    ],

    focus: "Recovery & functional independence",

    icon: HeartPulse,

    color: "#16A34A",
    darkColor: "#167344",
    lightColor: "#B6E6C5",
    softColor: "#E8F7ED",

    gradient:
      "linear-gradient(135deg, #089B92 0%, #16A34A 100%)",

    hotspots: [
      { x: 34, y: 23 },
      { x: 66, y: 23 },
      { x: 50, y: 39 },
      { x: 43, y: 51 },
      { x: 57, y: 51 },
      { x: 42, y: 73 },
      { x: 58, y: 73 },
    ],
  },
];

export const ORTHO_ANATOMY_IMAGE =
  "/services/orthopaedic-rehabilitation/anatomy.png";

export const ORTHO_DEFAULT_INDEX = 0;