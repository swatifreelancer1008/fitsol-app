import {
  Apple,
  Activity,
  Moon,
  Brain,
  CalendarCheck,
  HeartHandshake,
} from "lucide-react";

export const lifestyleDimensions = [
  {
    id: "nutrition",
    number: "01",
    title: "Nutrition",
    subtitle: "Mindful nourishment",
    icon: Apple,
    color: "#16A34A",
    darkColor: "#167344",
    lightColor: "#A5E6B5",
    softColor: "#E8F7ED",
    heading: "Nourish with intention.",
    description:
      "Develop healthier eating behaviours that complement your individual nutritional requirements, lifestyle and medical needs.",
    benefits: [
      "Mindful eating habits",
      "Consistent meal patterns",
      "Sustainable food choices",
    ],
    focus:
      "Building a healthier relationship with everyday food choices.",
  },
  {
    id: "movement",
    number: "02",
    title: "Movement",
    subtitle: "An active lifestyle",
    icon: Activity,
    color: "#149DDB",
    darkColor: "#0876A5",
    lightColor: "#83D6FA",
    softColor: "#E5F4FC",
    heading: "Make movement natural.",
    description:
      "Discover realistic opportunities to stay physically active throughout your day, according to your abilities and health requirements.",
    benefits: [
      "Reducing sedentary behaviour",
      "Active everyday routines",
      "Enjoyable physical activity",
    ],
    focus:
      "Making appropriate physical activity part of everyday life.",
  },
  {
    id: "sleep",
    number: "03",
    title: "Sleep",
    subtitle: "Rest and recovery",
    icon: Moon,
    color: "#087FA8",
    darkColor: "#10475D",
    lightColor: "#9BDDF5",
    softColor: "#E5F4FC",
    heading: "Rest. Restore. Renew.",
    description:
      "Understand how your daily routines and sleeping environment can influence sleep quality, energy and overall well-being.",
    benefits: [
      "Consistent sleeping routines",
      "Healthier evening habits",
      "Restorative sleep environment",
    ],
    focus:
      "Developing sustainable sleep habits around your individual schedule.",
  },
  {
    id: "stress",
    number: "04",
    title: "Stress",
    subtitle: "Emotional balance",
    icon: Brain,
    color: "#089B92",
    darkColor: "#087F79",
    lightColor: "#72E4D5",
    softColor: "#E1F5F2",
    heading: "Find your inner balance.",
    description:
      "Recognise everyday sources of stress and explore practical strategies to support emotional well-being and healthier responses.",
    benefits: [
      "Stress awareness",
      "Relaxation practices",
      "Work-life balance",
    ],
    focus:
      "Developing practical ways to manage everyday stress.",
  },
  {
    id: "habits",
    number: "05",
    title: "Habits",
    subtitle: "Behavioural change",
    icon: CalendarCheck,
    color: "#168344",
    darkColor: "#146B40",
    lightColor: "#9DE6BB",
    softColor: "#E8F7ED",
    heading: "Small steps. Lasting change.",
    description:
      "Replace unrealistic expectations with achievable goals and gradual behavioural changes that fit your everyday responsibilities.",
    benefits: [
      "Habit awareness",
      "Realistic goal setting",
      "Consistent healthy routines",
    ],
    focus:
      "Creating routines that are achievable and sustainable.",
  },
  {
    id: "wellbeing",
    number: "06",
    title: "Well-being",
    subtitle: "Whole-person wellness",
    icon: HeartHandshake,
    color: "#087F91",
    darkColor: "#086B7A",
    lightColor: "#89DCD9",
    softColor: "#E1F5F2",
    heading: "Make space for yourself.",
    description:
      "Explore the connections between physical, emotional and social well-being through a more balanced approach to everyday living.",
    benefits: [
      "Personal well-being",
      "Meaningful social connections",
      "Healthier self-care routines",
    ],
    focus:
      "Supporting the individual as a whole.",
  },
] as const;

export type LifestyleDimension =
  (typeof lifestyleDimensions)[number];