import {
  Stethoscope,
  Bone,
  Apple,
  Footprints,
  Brain,
} from "lucide-react";

export const geriatricCare = [
  {
    id: "medical-care",
    number: "01",
    title: "Medical care",
    subtitle: "General health & medical conditions",
    icon: Stethoscope,

    color: "#149DDB",
    lightColor: "#83D6FA",
    darkColor: "#0876A5",
    softColor: "#E5F4FC",

    heading: "Care for your changing health.",

    description:
      "Our Geriatric Wellness Program brings together personalised medical guidance and coordinated healthcare, considering your age, existing illnesses and individual health requirements.",

    benefits: [
      "Individual health assessment",
      "Existing medical conditions",
      "Age-appropriate medical guidance",
      "Coordinated multidisciplinary care",
    ],

    focus:
      "Understanding your overall health before designing an individual wellness program.",

    href: "/contact",
    linkLabel: "Discuss your healthcare needs",
  },

  {
    id: "joint-health",
    number: "02",
    title: "Joint & bone health",
    subtitle: "Comfort, mobility & movement",
    icon: Bone,

    color: "#16A34A",
    lightColor: "#A5E6B5",
    darkColor: "#167344",
    softColor: "#E8F7ED",

    heading: "Move with greater confidence.",

    description:
      "Personalised support for age-related joint pain, stiffness and musculoskeletal concerns, with an emphasis on maintaining comfortable movement and everyday physical function.",

    benefits: [
      "Joint pain management",
      "Bone and joint health",
      "Mobility and flexibility",
      "Everyday functional movement",
    ],

    focus:
      "Supporting comfortable movement while respecting existing orthopaedic conditions and physical limitations.",

    href: "/contact",
    linkLabel: "Explore joint health support",
  },

  {
    id: "medical-nutrition",
    number: "03",
    title: "Medical nutrition",
    subtitle: "Nourishment & vitality",
    icon: Apple,

    color: "#168344",
    lightColor: "#B3E8A9",
    darkColor: "#146B40",
    softColor: "#E8F7ED",

    heading: "Nourishment for every age.",

    description:
      "Individualised nutritional counselling considers changing dietary requirements, co-existing medical conditions, food preferences and everyday resources to support healthy ageing.",

    benefits: [
      "Age-appropriate nutrition",
      "Individual dietary guidance",
      "Nutritional requirements",
      "Sustainable eating habits",
    ],

    focus:
      "Developing practical nutritional strategies that complement your medical needs and daily lifestyle.",

    href: "/wellness-program/medical-nutrition",
    linkLabel: "Explore medical nutrition",
  },

  {
    id: "medical-exercise",
    number: "04",
    title: "Medical exercise",
    subtitle: "Strength & independence",
    icon: Footprints,

    color: "#149DDB",
    lightColor: "#65C8F5",
    darkColor: "#0876A5",
    softColor: "#E5F4FC",

    heading: "Stay active. Stay independent.",

    description:
      "Medically informed physical activity adapted to your age, individual abilities, health conditions and functional limitations to support an active and independent lifestyle.",

    benefits: [
      "Muscular strength and mobility",
      "Balance and coordination",
      "Everyday physical function",
      "Age-appropriate physical activity",
    ],

    focus:
      "Encouraging appropriate movement through exercise guidance that respects your individual capabilities.",

    href: "/wellness-program/medical-exercise",
    linkLabel: "Explore medical exercise",
  },

  {
    id: "lifestyle-counselling",
    number: "05",
    title: "Lifestyle counselling",
    subtitle: "Emotional & everyday well-being",
    icon: Brain,

    color: "#089B92",
    lightColor: "#72E4D5",
    darkColor: "#087F79",
    softColor: "#E1F5F2",

    heading: "Find balance in everyday life.",

    description:
      "Personalised lifestyle counselling supports healthier daily routines, emotional well-being and sustainable behavioural changes during different stages of ageing.",

    benefits: [
      "Healthier daily routines",
      "Emotional well-being",
      "Positive lifestyle habits",
      "Sustainable behavioural change",
    ],

    focus:
      "Helping you develop realistic and meaningful lifestyle habits that complement your overall healthcare.",

    href: "/wellness-program/lifestyle-counselling",
    linkLabel: "Explore lifestyle counselling",
  },
] as const;

export type GeriatricCareDimension =
  (typeof geriatricCare)[number];