import {
  HeartPulse,
  Bone,
  Flame,
  PersonStanding,
  Brain,
  CalendarDays,
  Gauge,
  Clock3,
  Activity,
  Layers3,
  TrendingUp,
} from "lucide-react";

export const healthSystems = [
  {
    id: "cardiovascular",
    number: "01",
    title: "Cardiovascular",
    subtitle: "Heart & circulation",
    icon: HeartPulse,
    color: "#149DDB",
    darkColor: "#0876A5",
    lightColor: "#65C8F5",
    softColor: "#E5F4FC",
    heading: "Build a stronger heart.",
    description:
      "Appropriate aerobic exercise supports cardiovascular fitness, healthy circulation and blood pressure management. Exercise intensity should be adapted to your individual health and physical capabilities.",
    benefits: [
      "Cardiorespiratory fitness",
      "Healthy blood circulation",
      "Improved exercise tolerance",
      "Blood pressure management",
    ],
    exercises: [
      "Walking",
      "Cycling",
      "Aerobic exercise",
    ],
    consideration:
      "Cardiovascular health, exercise intensity and individual exercise tolerance.",
    hotspots: [
      { x: 151, y: 125 },
    ],
  },
  {
    id: "musculoskeletal",
    number: "02",
    title: "Musculoskeletal",
    subtitle: "Muscles, bones & joints",
    icon: Bone,
    color: "#16A34A",
    darkColor: "#167344",
    lightColor: "#9BE6BB",
    softColor: "#E8F7ED",
    heading: "Build stronger foundations.",
    description:
      "Appropriate resistance and functional exercise can support muscular strength, bone health, joint function and everyday mobility.",
    benefits: [
      "Muscular strength",
      "Bone health",
      "Functional mobility",
      "Physical independence",
    ],
    exercises: [
      "Resistance training",
      "Mobility exercises",
      "Functional training",
    ],
    consideration:
      "Joint health, movement quality, physical limitations and appropriate resistance.",
    hotspots: [
      { x: 110, y: 103 },
      { x: 190, y: 103 },
      { x: 126, y: 282 },
      { x: 174, y: 282 },
    ],
  },
  {
    id: "metabolic",
    number: "03",
    title: "Metabolic",
    subtitle: "Energy & metabolism",
    icon: Flame,
    color: "#089B92",
    darkColor: "#087F79",
    lightColor: "#62DED1",
    softColor: "#E1F5F2",
    heading: "Move towards metabolic health.",
    description:
      "Regular physical activity can support insulin sensitivity, glucose regulation and energy expenditure alongside appropriate medical and nutritional care.",
    benefits: [
      "Glucose regulation",
      "Insulin sensitivity",
      "Weight management",
      "Metabolic health",
    ],
    exercises: [
      "Aerobic activity",
      "Resistance exercise",
      "Active routines",
    ],
    consideration:
      "Individual metabolic health, nutritional requirements and exercise tolerance.",
    hotspots: [
      { x: 150, y: 182 },
    ],
  },
  {
    id: "neuromotor",
    number: "04",
    title: "Neuromotor",
    subtitle: "Balance & coordination",
    icon: PersonStanding,
    color: "#087FA8",
    darkColor: "#10475D",
    lightColor: "#80D8F5",
    softColor: "#E5F4FC",
    heading: "Move with greater confidence.",
    description:
      "Balance, coordination and functional movement exercises can support postural stability, movement control and physical independence.",
    benefits: [
      "Postural stability",
      "Movement coordination",
      "Balance and agility",
      "Functional independence",
    ],
    exercises: [
      "Balance training",
      "Coordination drills",
      "Functional movement",
    ],
    consideration:
      "Movement control, stability, neurological health and fall-risk considerations.",
    hotspots: [
      { x: 150, y: 207 },
      { x: 126, y: 282 },
      { x: 174, y: 282 },
    ],
  },
  {
    id: "mental",
    number: "05",
    title: "Mental wellbeing",
    subtitle: "Mind & body",
    icon: Brain,
    color: "#168344",
    darkColor: "#146B40",
    lightColor: "#86DEB6",
    softColor: "#E8F7ED",
    heading: "A healthier body. A clearer mind.",
    description:
      "Regular physical activity can support emotional well-being, sleep quality and mental health as part of an integrated approach to healthcare.",
    benefits: [
      "Emotional well-being",
      "Better sleep quality",
      "Mental health support",
      "Stress management",
    ],
    exercises: [
      "Walking",
      "Enjoyable activities",
      "Mindful movement",
    ],
    consideration:
      "Comfortable, enjoyable and sustainable activities suited to individual preferences.",
    hotspots: [
      { x: 150, y: 42 },
    ],
  },
];

export const prescriptionFactors = [
  {
    letter: "F",
    title: "Frequency",
    icon: CalendarDays,
    color: "#149DDB",
    question: "How often should you move?",
    description:
      "Exercise frequency considers your medical needs, daily routine, recovery requirements and current physical activity levels.",
    focus: "Consistency and appropriate recovery.",
  },
  {
    letter: "I",
    title: "Intensity",
    icon: Gauge,
    color: "#089B92",
    question: "How challenging should it be?",
    description:
      "Exercise intensity is adapted to your fitness, medical considerations, physical capabilities and tolerance to activity.",
    focus: "Appropriate physical effort.",
  },
  {
    letter: "T",
    title: "Time",
    icon: Clock3,
    color: "#16A34A",
    question: "How long should you exercise?",
    description:
      "Exercise duration considers endurance, available time, physical capabilities and recovery requirements.",
    focus: "Suitable session duration.",
  },
  {
    letter: "T",
    title: "Type",
    icon: Activity,
    color: "#149DDB",
    question: "Which movement is right for you?",
    description:
      "Aerobic, resistance, mobility and balance exercises serve different purposes and can be combined according to individual needs.",
    focus: "Purposeful exercise selection.",
  },
  {
    letter: "V",
    title: "Volume",
    icon: Layers3,
    color: "#089B92",
    question: "How much exercise overall?",
    description:
      "Exercise volume considers the total amount of physical activity, including its frequency, duration and intensity.",
    focus: "An appropriate overall workload.",
  },
  {
    letter: "P",
    title: "Progression",
    icon: TrendingUp,
    color: "#16A34A",
    question: "How should you progress?",
    description:
      "Exercise demands can be adjusted gradually as physical capabilities, fitness levels and individual health needs change.",
    focus: "Gradual and sustainable progress.",
  },
];

export type HealthSystem =
  (typeof healthSystems)[number];