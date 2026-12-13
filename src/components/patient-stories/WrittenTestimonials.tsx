"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Quote,
  X,
  MousePointer2,
  Check,
  MessageSquareText,
} from "lucide-react";

import {
  useState,
  useEffect,
  useRef,
  useId,
} from "react";

/* ==========================================
   TYPES
========================================== */

type Category =
  | "Sports Medicine"
  | "Orthopaedic Rehabilitation";

type Filter = "All" | Category;

type Testimonial = {
  id: string;
  name: string;
  category: Category;
  image?: string;
  position?: string;
  excerpt: string;
  testimonial: string;
};

/* ==========================================
   TESTIMONIAL DATA

   Add image paths wherever photographs
   are available.

   Missing images automatically display
   artistic monogram backgrounds.
========================================== */

const testimonials: Testimonial[] = [
  {
    id: "akhil-bhasin",
    name: "Akhil Bhasin",
    category: "Sports Medicine",
    image: "/testimonial/akhil-gallery.png",
    position: "50% 40%",
    excerpt:
      "Thanks to Dr. Tarun, I have transitioned from a back injury patient to an aspiring half marathon runner.",
    testimonial: `In June 2017, I walked into Fitsol, with severe back trouble, which I had been dealing with for over 6 months. Dr.Tarun Sachdeva, in his diagnosis, identified that I had a SI Joint Dysfunction and promised me complete recovery through his treatment, which I am glad to say, he completely cured. Thanks to Dr. Tarun , I have transitioned from a back injury patient to an aspiring half marathon runner. My journey with Dr.Tarun has been a little over one and some of the key results are:

1. 100 percent recovery from SI Joint Dysfunction and Sciatica Pain.
2. Posture Correction of my spine, hips, knees.
3. Weight Reduction of 16 kgs.
4. Reduction of Hypothyroidism Medication Doseage and improved functioning of thyroid gland.
5. Close to 1000 kms of running since July 2017, without any injury.

I would highly recommend Dr. Tarun Sachdeva for you and your family's fitness and well-being. From Injury treatment to Lifestyle Modification to Customized Fitness Regime to Nutrition plans and much more.`,
  },
  {
    id: "siddhant-sharma",
    name: "Siddhant Sharma",
    category: "Sports Medicine",
    image: "/testimonial/siddhant-gallery.png",
    excerpt:
      "You go with an injury and sad face and you come out fitter and happy.",
    testimonial: `You go with an injury and sad face and you come out fitter and happy. the reason behind writing about being sad and happy is very essential for a sportsperson suffering from injury and FitSol gives the best advanced treatment in the country. Dr. Tarun and his team is one of the best I have come across. I have been treated by him for all my sports injuries since last 10 years.`,
  },
  {
    id: "ajay-jain",
    name: "Ajay Jain",
    category: "Sports Medicine",
    image: "/testimonial/ajay-gallery.png",
    excerpt:
      "He treated my hamstring injury in the most professional manner. And i healed very fast.",
    testimonial: `Dr. Tarun is amazingly hardworking and disciplined. He treated my hamstring injury in the most professional manner. And i healed very fast. Thankuu doctor`,
  },
  {
    id: "mridul-chopra",
    name: "Mridul Chopra",
    category: "Sports Medicine",
    image: "/testimonial/mridul-gallery.png",
    excerpt:
      "One of the few doctors who treats you with so much of respect and offcourse a very knowledgeable/genuine person.",
    testimonial: `One of the few doctors who treats you with so much of respect and offcourse a very knowledgeable/genuine person. Have had a successfull lower back (annular tear) treatment and to be honest i gave up all hopes until I met Dr Tarun. Highly recommended`,
  },
  {
    id: "nitish-jalali",
    name: "Nitish Jalali",
    category: "Sports Medicine",
    image: "/testimonial/nitish-gallery.png",
    excerpt:
      "He is passionate, extremely knowledgeable, and is personally engaged with his patients.",
    testimonial: `Dr Tarun is a genius!! He is passionate, extremely knowledgeable, and is personally engaged with his patients. I just cannot put into words how glad I am to have found his clinic. I had a niggling lower back pain due to an ACL surgery (which wasn't fully rehab'd). His 'hand of god' + rehab and strength and conditioning exercises fixed everything to perfection. Hands down the best clinic in Delhi.`,
  },
  {
    id: "sehran-sandhu",
    name: "Sehran Sandhu",
    category: "Sports Medicine",
    image: "/testimonial/sandhu-gallery.png",
    position: "50% 40%",
    excerpt:
      "I am really thankful to Dr. Tarun for doing miracle in healing my wrist injury & making me stronger...",
    testimonial: `I am really thankful to Dr. Tarun for doing miracle in healing my wrist injury & making me stronger...💪 Best clinic in India`,
  },
  {
    id: "ajay-tikaria",
    name: "Ajay Tikaria",
    category: "Sports Medicine",
    image: "/testimonial/ajay-tikaria-gallery.png",
    excerpt:
      "Thank You Dr Tarun Sachdeva for treating my ACL Injury and help me get relief in my knee pain.",
    testimonial: `Thank You Dr Tarun Sachdeva for treating my ACL Injury and help me get relief in my knee pain.`,
  },

  /* ========================================
     ORTHOPAEDIC REHABILITATION
  ======================================== */

  {
    id: "pamita-kochhar",
    name: "Pamita Kochhar",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/pamita-gallery.png",
    excerpt:
      "Dr Tarun’s dedication is beyond amazing.",
    testimonial: `By far one of the best doctors I have come across .. Dr Tarun’s dedication is beyond amazing. My son had Osgood Schlatter due to which he was in a lot of pain in both his knees. He couldn’t run or play soccer. But with Dr Taruns treatment, motivation and personal touch , he has recovered very well.`,
  },
  {
    id: "akshay-ojha",
    name: "Akshay Ojha",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/akshay-gallery.png",
    excerpt:
      "His enthusiasm and passion towards his work is remarkable.",
    testimonial: `Dr Tarun is a great doctor, a wonderful person and a lovely friend. His enthusiasm and passion towards his work is remarkable. I had a rare problem/ injury in my shoulder which could not be identified by other doctors I had visited before coming to Dr Tarun. Once he diagnosed my shoulder, he planned my entire treatment and made sure that everything went as per plan. After all the hard work put in by him, my shoulder is perfectly fine now. Thankyou for the treatment.`,
  },
  {
    id: "megha-arora",
    name: "Megha Arora",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/megha-gallery.png",
    position: "50% 40%",
    excerpt:
      "I owe my current state of health, fitness and happiness to Dr Tarun Sachdeva :)",
    testimonial: `I owe my current state of health, fitness and happiness to Dr Tarun Sachdeva :) I never believed that my 8 year old problem of slip disc could be treated and the miracle did happen last year !! I have my fullest faith in Dr Tarun and highly recommend him for all :)`,
  },
  {
    id: "udayvir-kochhar",
    name: "Udayvir Kochhar",
    category: "Orthopaedic Rehabilitation",
    excerpt:
      "But with Doctor Tarun's amazing treatment, I am able to run and play sports again.",
    testimonial: `I have been suffering from Osgood Schlatter's Syndrome for about a year and a half and I was unable to play any sport. But with Doctor Tarun's amazing treatment, I am able to run and play sports again.`,
  },
  {
    id: "vaibhav-manchanda",
    name: "Vaibhav Manchanda",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/vaibhav-gallery.png",
    excerpt:
      "He is a highly committed doctor who has personally given me a lot of attention and care while treating my back and neck problems.",
    testimonial: `Dr Tarun has years of experience treating top sportspersons and teams in India. He is a highly committed doctor who has personally given me a lot of attention and care while treating my back and neck problems.`,
  },
  {
    id: "pallavi-purwar",
    name: "Pallavi Purwar",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/pallavi-gallery.png",
    excerpt:
      "Fitsol is not a physiotherapy centre. It is a holistic approach to recovery and rehabilitation.",
    testimonial: `I have sought treatment with Dr Tarun and have had an amazing journey to full recovery. It was the right balance of rehab and rest for me and he was very happy to help and easy to connect with. Fitsol is not a physiotherapy centre. It is a holistic approach to recovery and rehabilitation. Excellent team under Dr Tarun's leadership has made the 2 months to recovery an enjoyable experience. For any injury, I would recommend fitsol as a mandatory part of multidisciplinary treatments.`,
  },
  {
    id: "honey-sachdeva",
    name: "Honey Sachdeva",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/honey-gallery.png",
    excerpt:
      "Highly recommend Dr Tarun and Fitsol for Shoulder and Neck Pain",
    testimonial: `Highly recommend Dr Tarun and Fitsol for Shoulder and Neck Pain`,
  },
  {
    id: "jyoti-yadav",
    name: "Jyoti Yadav",
    category: "Orthopaedic Rehabilitation",
    excerpt:
      "Very helpfull every time. After taking my session I full of posivity.",
    testimonial: `Very helpfull every time. After taking my session I full of posivity.`,
  },
  {
    id: "priyanka-chaudhary",
    name: "Priyanka Chaudhary",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/priyanka-gallery.png",
    excerpt:
      "Thank You Dr Tarun Sachdeva. Five Stars.",
    testimonial: `Thank You Dr Tarun Sachdeva. Five Stars.`,
  },
  {
    id: "venuja-gupta",
    name: "Venuja Gupta",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/venuja-gallery.png",
    excerpt:
      "His passion for treating his patients is so vibrant that his efforts are visible through results that he achieves.",
    testimonial: `I’m so glad I was introduced to him for my treatment. I had a very bad elbow fracture due to which my elbow couldn’t bend below 90 degrees even after taking rigorous physiotherapy it got stuck. After taking treatment from him I’m able to bend my elbow to 37 degrees now (without any physical pain). He helped me stay motivated throughout. His passion for treating his patients is so vibrant that his efforts are visible through results that he achieves.`,
  },
  {
    id: "tenzing-jamyang",
    name: "Tenzing Jamyang",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/tenz-gallery.png",
    excerpt:
      "The effort he puts in his work is truly one of a kind.",
    testimonial: `Dr Tarun is a thorough professional who works wonders with his skill and is truly the best in his field. He's been a godsend for me, both as a friend and as a doctor. I've known him as someone who's really humble, passionate and down to earth.. someone who genuinely cares for others and their well being. I was going through a lot of pain due to strain and disruption in my shoulder-back area. He was extremely patient and devoted a lot of time in understanding my history and ensuring proper diagnosis. The subsequent treatment was brilliant and complete in all aspects. The effort he puts in his work is truly one of a kind. Thank you so much Doc! Wishing you and your team lots of love and success!`,
  },
  {
    id: "ashish-arora",
    name: "Ashish Arora",
    category: "Orthopaedic Rehabilitation",
    excerpt:
      "Dr Tarun has got magic in his hand, his treatment really works even when all others fail.",
    testimonial: `Dr Tarun has got magic in his hand, his treatment really works even when all others fail. He is a genious.`,
  },
  {
    id: "susheela-sangam",
    name: "Susheela Sangam",
    category: "Orthopaedic Rehabilitation",
    excerpt:
      "I am completely fine with zero pain and complete mobility",
    testimonial: `Wonderful experience I was suffering from Back pain since last 6 months and I was unable to walk because of that but after taking treatment from FitSol I am completely fine with zero pain and complete mobility I gratefully thanks to FitSol clinic`,
  },
  {
    id: "akrant-bharadwaj",
    name: "Akrant Bharadwaj",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/akrant-gallery.png",
    excerpt:
      "Dr Tarun is personally engaged with his patients, as a result, the care given is of highest quality.",
    testimonial: `The clinic is one of the most advanced in Delhi for all your physiotherapy needs. Dr Tarun is personally engaged with his patients, as a result, the care given is of highest quality. I had problem with my left knee and he treated it without any undue medication. I would highly recommend his services and the clinic to sportsperson and general public alike. The services at the clinic are far superior to some other popular services in Delhi.`,
  },
  {
    id: "jagdeep-sharma",
    name: "Jagdeep Sharma",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/jagdeep-gallery.png",
    excerpt:
      "Staff was polite, professional and well trained too. Clinic is spacious and very well maintained.",
    testimonial: `Took few sittings for my lower back pain and tbh I felt very light and relaxed just after the first sitting. Staff was polite, professional and well trained too. Clinic is spacious and very well maintained. On top of all this I always had the expert ( Dr. Tarun) by my side to advise me on my posture, some easy to do exercises. Very satisfied with the line of treatment.`,
  },
  {
    id: "deepti-tandon",
    name: "Deepti Tandon",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/deepti-gallery.png",
    excerpt:
      "A dedicated professional still always personally engaged with his clients' well being.",
    testimonial: `So blessed to have been treated for back injury treatment (PIVD) by Dr. Tarun who put in so much hard work and used his expertise to make me feel better with the right exercises, diet and treatment. A dedicated professional still always personally engaged with his clients' well being. So many acquaintances have visited too and come back healthier. Highly recommended!`,
  },
  {
    id: "pushpinder-rani",
    name: "Pushpinder Rani",
    category: "Orthopaedic Rehabilitation",
    excerpt:
      "Now I am pain free and all thanks goes to Dr. Tarun and his team.",
    testimonial: `I came to Dr. Tarun with my lower back disc problem. I was given 16 sessions and after 3-4 seasons I felt so good. Now I am pain free and all thanks goes to Dr. Tarun and his team. I was given some physical therapies, manual therapies and exercise and strengthening. I am so happy with my treatment and I would highly recommend this clinic to others.`,
  },
  {
    id: "robby-gulri",
    name: "Robby Gulri",
    category: "Orthopaedic Rehabilitation",
    image: "/testimonial/robby-gallery.png",
    excerpt:
      "I am very pleased with the therapy I got at FitSol and am now running and climbing stairs pain free.",
    testimonial: `I had a chronic knee problem that didn’t allow me to live an active lifestyle. Dr. Tarun is a very knowledgeable and dedicated physician who took a lot of personal interest in my case and was involved in every stage of my treatment. I am very pleased with the therapy I got at FitSol and am now running and climbing stairs pain free. I strongly recommend Dr. Tarun and his team.`,
  },
];

/* ==========================================
   FILTER CONFIGURATION
========================================== */

const filters: {
  label: string;
  mobileLabel: string;
  value: Filter;
}[] = [
  {
    label: "All voices",
    mobileLabel: "All",
    value: "All",
  },
  {
    label: "Sports Medicine",
    mobileLabel: "Sports",
    value: "Sports Medicine",
  },
  {
    label: "Orthopaedic Rehabilitation",
    mobileLabel: "Orthopaedic",
    value: "Orthopaedic Rehabilitation",
  },
];

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function getPatientIndex(id: string) {
  return testimonials.findIndex(
    (patient) => patient.id === id
  );
}

/* ==========================================
   ARTISTIC BACKGROUND PALETTES
========================================== */

const palettes = [
  {
    background: "#10475d",
    foreground: "#e7f5f1",
    pattern: "#91d5cc",
  },
  {
    background: "#285d49",
    foreground: "#f0f8e9",
    pattern: "#b8dca9",
  },
  {
    background: "#d9e8d7",
    foreground: "#285d49",
    pattern: "#438e6a",
  },
  {
    background: "#087f91",
    foreground: "#ffffff",
    pattern: "#a8e5df",
  },
  {
    background: "#dcebe8",
    foreground: "#10475d",
    pattern: "#4296a1",
  },
  {
    background: "#3e705d",
    foreground: "#f3f8ec",
    pattern: "#b9d9ae",
  },
  {
    background: "#b9d5c5",
    foreground: "#10475d",
    pattern: "#438e6a",
  },
];

/* ==========================================
   ARTISTIC MONOGRAM

   Four deterministic background variations:
   1. Orbital movement
   2. Flowing movement lines
   3. Concentric circles
   4. Geometric motion

   No random values, no hydration mismatch.
========================================== */

function PatientMonogram({
  name,
  index,
}: {
  name: string;
  index: number;
}) {
  const palette =
    palettes[index % palettes.length];

  const variant = index % 4;

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Orbital movement */}

        {variant === 0 &&
          Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="50"
              rx="47"
              ry="19"
              transform={`rotate(${i * 15} 50 50)`}
              stroke={palette.pattern}
              strokeOpacity="0.22"
              strokeWidth="0.65"
            />
          ))}

        {/* Flowing movement lines */}

        {variant === 1 &&
          Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={`
                M ${-65 + i * 9} 115
                C ${100 - i * 3} 70,
                  ${-45 + i * 10} 30,
                  ${65 + i * 8} -15
              `}
              stroke={palette.pattern}
              strokeOpacity="0.24"
              strokeWidth="0.7"
            />
          ))}

        {/* Concentric circles */}

        {variant === 2 &&
          Array.from({ length: 11 }, (_, i) => (
            <circle
              key={i}
              cx="88"
              cy="12"
              r={8 + i * 10}
              stroke={palette.pattern}
              strokeOpacity="0.24"
              strokeWidth="0.65"
            />
          ))}

        {/* Geometric motion */}

        {variant === 3 &&
          Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={8 + i * 3}
              y={8 + i * 3}
              width={84 - i * 6}
              height={84 - i * 6}
              rx="14"
              transform={`rotate(${i * 10} 50 50)`}
              stroke={palette.pattern}
              strokeOpacity="0.24"
              strokeWidth="0.7"
            />
          ))}
      </svg>

      {/* Initials */}

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="select-none font-serif text-[clamp(1.25rem,2.2vw,2rem)] font-normal italic tracking-[-0.06em]"
          aria-hidden="true"
        >
          {getInitials(name)}
        </span>
      </div>

      {/* Subtle depth */}

      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/[0.08]" />
    </div>
  );
}

/* ==========================================
   PATIENT PORTRAIT

   Automatically falls back to the monogram
   when no image is available or image fails.
========================================== */

function PatientPortrait({
  patient,
  index,
  sizes = "100px",
}: {
  patient: Testimonial;
  index: number;
  sizes?: string;
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <>
      {patient.image && !imageError ? (
        <Image
          src={patient.image}
          alt={patient.name}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-110 motion-reduce:transition-none"
          style={{
            objectPosition:
              patient.position || "50% 40%",
          }}
          onError={() => setImageError(true)}
        />
      ) : (
        <PatientMonogram
          name={patient.name}
          index={index}
        />
      )}
    </>
  );
}

/* ==========================================
   PATIENT MOSAIC TILE
========================================== */

function PatientTile({
  patient,
  index,
  active,
  onSelect,
}: {
  patient: Testimonial;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Read testimonial from ${patient.name}`}
      aria-pressed={active}
      title={patient.name}
      className={`
        group relative aspect-square min-w-0
        overflow-hidden rounded-[9px]
        text-left outline-none
        transition-all duration-300
        focus-visible:ring-2
        focus-visible:ring-[#169650]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#f4f6f0]
        motion-reduce:transition-none
        sm:rounded-[10px]
        ${
          active
            ? "ring-2 ring-[#169650] ring-offset-2 ring-offset-[#f4f6f0]"
            : "ring-1 ring-black/[0.035] hover:ring-[#169650]/60"
        }
      `}
    >
      <PatientPortrait
        patient={patient}
        index={index}
        sizes="(max-width: 639px) 64px, (max-width: 1023px) 80px, 110px"
      />

      {/* Hover overlay */}

      <div
        className={`
          pointer-events-none absolute inset-0
          bg-gradient-to-t
          from-[#092c25]/90
          via-[#092c25]/10
          to-transparent
          transition-opacity duration-300
          ${
            active
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          }
        `}
      />

      {/* Patient name */}

      <div
        className={`
          absolute inset-x-0 bottom-0
          px-1.5 pb-1.5 pt-3
          transition-all duration-300
          motion-reduce:transform-none
          ${
            active
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          }
        `}
      >
        <span className="block truncate text-[8px] font-medium leading-tight text-white sm:text-[9px]">
          {patient.name}
        </span>
      </div>

      {/* Selected indicator */}

      {active && (
        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#169650] text-white shadow-sm sm:h-[18px] sm:w-[18px]">
          <Check
            size={10}
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </span>
      )}
    </button>
  );
}

/* ==========================================
   FULL TESTIMONIAL MODAL

   Native dialog:
   - Focus management
   - Escape key support
   - Modal semantics
   - Backdrop
========================================== */

function TestimonialModal({
  patient,
  onClose,
}: {
  patient: Testimonial;
  onClose: () => void;
}) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeRef =
    useRef<HTMLButtonElement>(null);

  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      dialog.close();

      document.body.style.overflow =
        previousOverflow;

      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[88dvh]
        w-[calc(100%_-_24px)]
        max-w-[720px]
        overflow-hidden
        rounded-[22px]
        border-0 bg-[#f7f9f4]
        p-0 text-[#10475d]
        shadow-[0_30px_100px_rgba(0,0,0,0.25)]
        backdrop:bg-[#092c25]/65
        backdrop:backdrop-blur-sm
        sm:w-[calc(100%_-_48px)]
        sm:rounded-[26px]
      "
    >
      <div className="flex max-h-[88dvh] flex-col">
        {/* Modal header */}

        <div className="relative isolate shrink-0 overflow-hidden bg-[linear-gradient(120deg,#123f34,#10475d)] px-5 pb-5 pt-6 sm:px-8 sm:pb-7 sm:pt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full border border-white/10"
          />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close testimonial"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#10475d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X size={18} strokeWidth={1.5} />
          </button>

          <p className="mb-5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#b6dbb7] sm:text-[10px]">
            In their own words
          </p>

          <div className="flex items-center gap-4">
            <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[12px] ring-1 ring-white/20 sm:h-[84px] sm:w-[84px]">
              <PatientPortrait
                key={patient.id}
                patient={patient}
                index={getPatientIndex(patient.id)}
                sizes="84px"
              />
            </div>

            <div className="min-w-0">
              <h3
                id={titleId}
                className="text-xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-[28px]"
              >
                {patient.name}
              </h3>

              <p className="mt-1.5 text-[11px] leading-relaxed text-[#c0d9cc] sm:text-xs">
                {patient.category}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable testimonial content */}

        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8">
          <Quote
            size={32}
            strokeWidth={1.2}
            className="mb-4 text-[#169650]"
            aria-hidden="true"
          />

          <blockquote className="whitespace-pre-line text-[14px] leading-[1.9] text-[#3f5950] sm:text-[15px] sm:leading-[1.95]">
            {patient.testimonial}
          </blockquote>

          <div className="mt-7 border-t border-[#10475d]/10 pt-4">
            <p className="text-[11px] leading-relaxed text-[#64746b]">
              This testimonial reflects an individual
              patient&apos;s personal experience.
              Treatment outcomes may vary.
            </p>
          </div>
        </div>

        {/* Modal footer */}

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#10475d]/10 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2">
            <MessageSquareText
              size={16}
              strokeWidth={1.5}
              className="text-[#169650]"
              aria-hidden="true"
            />

            <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#64746b] sm:text-[10px]">
              The voices of FitSol
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#10475d] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#169650] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#169650]"
          >
            Close story
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ==========================================
   MAIN WRITTEN TESTIMONIALS COMPONENT
========================================== */

export default function WrittenTestimonials() {
  const [filter, setFilter] =
    useState<Filter>("All");

  const [activeId, setActiveId] =
    useState(testimonials[0].id);

  const [modalPatient, setModalPatient] =
    useState<Testimonial | null>(null);

  const galleryRef =
    useRef<HTMLDivElement>(null);

  /* ========================================
     FILTERED PATIENTS
  ======================================== */

  const filteredTestimonials =
    filter === "All"
      ? testimonials
      : testimonials.filter(
          (patient) => patient.category === filter
        );

  const activePatient =
    filteredTestimonials.find(
      (patient) => patient.id === activeId
    ) || filteredTestimonials[0];

  const activeIndex =
    filteredTestimonials.findIndex(
      (patient) => patient.id === activePatient.id
    );

  const sportsCount = testimonials.filter(
    (patient) =>
      patient.category === "Sports Medicine"
  ).length;

  const orthopaedicCount = testimonials.filter(
    (patient) =>
      patient.category ===
      "Orthopaedic Rehabilitation"
  ).length;

  /* ========================================
     CATEGORY SELECTION
  ======================================== */

  const handleFilter = (value: Filter) => {
    setFilter(value);

    const firstPatient = testimonials.find(
      (patient) =>
        value === "All" ||
        patient.category === value
    );

    if (firstPatient) {
      setActiveId(firstPatient.id);
    }

    galleryRef.current?.scrollTo({
      left: 0,
      behavior: "auto",
    });
  };

  /* ========================================
     PREVIOUS / NEXT PATIENT
  ======================================== */

  const navigatePatient = (
    direction: "previous" | "next"
  ) => {
    const length = filteredTestimonials.length;

    const nextIndex =
      direction === "next"
        ? (activeIndex + 1) % length
        : (activeIndex - 1 + length) % length;

    setActiveId(
      filteredTestimonials[nextIndex].id
    );
  };

  /* ========================================
     KEEP ACTIVE PATIENT VISIBLE

     Horizontal scrolling only.
     Does not move the main website page.
  ======================================== */

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    if (
      gallery.scrollWidth <= gallery.clientWidth
    ) {
      return;
    }

    const activeTile =
      gallery.querySelector<HTMLButtonElement>(
        '[aria-pressed="true"]'
      );

    if (!activeTile) return;

    const galleryRect =
      gallery.getBoundingClientRect();

    const tileRect =
      activeTile.getBoundingClientRect();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      tileRect.left < galleryRect.left ||
      tileRect.right > galleryRect.right
    ) {
      const offset =
        tileRect.left -
        galleryRect.left -
        gallery.clientWidth / 2 +
        tileRect.width / 2;

      gallery.scrollBy({
        left: offset,
        behavior: reducedMotion
          ? "auto"
          : "smooth",
      });
    }
  }, [activeId, filter]);

  return (
    <>
      <section
        id="patient-testimonials"
        aria-labelledby="written-testimonials-heading"
        className="relative isolate scroll-mt-28 overflow-hidden"
      >
        {/* ==================================
            SUBTLE BACKGROUND GRAPHICS
        ================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-48 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#169650]/[0.035] blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#149ddb]/[0.045] blur-[100px]"
        />

        {/* ==================================
            SHARED WEBSITE CONTAINER
        ================================== */}

        <div className="relative mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-10 sm:py-8 lg:px-16 lg:py-8 xl:px-[6%] xl:py-10">
          {/* ==================================
              COMPACT EDITORIAL HEADING
          ================================== */}

          <div className="mb-5 flex items-end justify-between gap-4 lg:mb-6">
            <div className="min-w-0">
              {/* Eyebrow */}

              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#169650] sm:w-8" />

                <span className="text-[8px] font-medium uppercase tracking-[0.16em] text-[#426b5c] sm:text-[10px] sm:tracking-[0.19em]">
                  The people behind our purpose
                </span>
              </div>

              {/* Heading */}

              <h2
                id="written-testimonials-heading"
                className="text-[clamp(1.85rem,4vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.05em] text-[#10475d]"
              >
                Many journeys.{" "}

                <span className="block font-serif font-normal italic tracking-[-0.04em] text-[#169650] sm:inline">
                  One purpose.
                </span>
              </h2>
            </div>

            {/* Dynamic testimonial count */}

            <div className="shrink-0 border-l border-[#10475d]/15 pl-4 text-right sm:pl-6">
              <div className="text-[36px] font-light leading-none tracking-[-0.07em] text-[#10475d] sm:text-[48px] lg:text-[54px]">
                {testimonials.length}
              </div>

              <p className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.12em] text-[#64746b] sm:text-[10px]">
                Patient stories
              </p>
            </div>
          </div>

          {/* ==================================
              CATEGORY FILTERS
          ================================== */}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 lg:mb-5">
            <div
              role="group"
              aria-label="Filter patient testimonials"
              className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            >
              {filters.map((item) => {
                const isActive =
                  filter === item.value;

                const count =
                  item.value === "All"
                    ? testimonials.length
                    : item.value ===
                        "Sports Medicine"
                      ? sportsCount
                      : orthopaedicCount;

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() =>
                      handleFilter(item.value)
                    }
                    aria-pressed={isActive}
                    className={`
                      inline-flex min-h-9
                      items-center gap-1.5
                      rounded-full border
                      px-3 py-2
                      text-[10px] font-medium
                      transition-colors duration-200
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#169650]
                      sm:px-4 sm:text-[11px]
                      ${
                        isActive
                          ? "border-[#10475d] bg-[#10475d] text-white"
                          : "border-[#10475d]/10 bg-white/40 text-[#426b5c] hover:border-[#169650]/40 hover:bg-[#e5eee2]"
                      }
                    `}
                  >
                    <span className="sm:hidden">
                      {item.mobileLabel}
                    </span>

                    <span className="hidden sm:inline">
                      {item.label}
                    </span>

                    <span
                      className={`
                        text-[9px] tabular-nums
                        ${
                          isActive
                            ? "text-white/60"
                            : "text-[#64746b]"
                        }
                      `}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop interaction hint */}

            <div className="hidden items-center gap-2 lg:flex">
              <MousePointer2
                size={13}
                strokeWidth={1.5}
                className="text-[#169650]"
                aria-hidden="true"
              />

              <span className="text-[10px] text-[#64746b]">
                Select a patient to discover their story
              </span>
            </div>
          </div>

          {/* ==================================
              MAIN PATIENT VOICES WALL

              Desktop:
              Left: Portrait mosaic
              Right: Active testimonial

              Mobile/tablet:
              Two swipeable portrait rows
              Testimonial panel underneath
          ================================== */}

          <div className="grid items-stretch gap-4 lg:grid-cols-[1.2fr_1fr] lg:gap-5 xl:grid-cols-[1.25fr_1fr] xl:gap-6">
            {/* ================================
                PATIENT PORTRAIT MOSAIC
            ================================ */}

            <div className="flex min-w-0 items-center rounded-[16px] border border-[#10475d]/[0.06] bg-white/25 p-2 sm:rounded-[18px] sm:p-3 lg:p-3.5">
              <div
                ref={galleryRef}
                role="group"
                aria-label="Choose a patient story"
                className="
                  grid w-full min-w-0
                  auto-cols-[62px]
                  grid-flow-col
                  grid-rows-2
                  snap-x snap-proximity
                  gap-2
                  overflow-x-auto
                  overscroll-x-contain
                  p-1
                  [scrollbar-width:none]
                  [&::-webkit-scrollbar]:hidden

                  sm:auto-cols-[76px]
                  sm:gap-2.5

                  lg:grid-flow-row
                  lg:grid-cols-7
                  lg:grid-rows-none
                  lg:auto-cols-auto
                  lg:overflow-visible
                  lg:snap-none
                  lg:gap-2

                  xl:grid-cols-8
                  xl:gap-2.5

                  2xl:grid-cols-9
                "
              >
                {filteredTestimonials.map(
                  (patient) => (
                    <PatientTile
                      key={patient.id}
                      patient={patient}
                      index={getPatientIndex(
                        patient.id
                      )}
                      active={
                        patient.id ===
                        activePatient.id
                      }
                      onSelect={() =>
                        setActiveId(patient.id)
                      }
                    />
                  )
                )}
              </div>
            </div>

            {/* ================================
                ACTIVE TESTIMONIAL PANEL
            ================================ */}

            <div
              className="
                relative isolate flex
                min-h-[240px] min-w-0
                flex-col justify-between
                overflow-hidden
                rounded-[18px]
                bg-[linear-gradient(125deg,#123f34_0%,#174d40_55%,#10475d_100%)]
                p-5
                text-white

                sm:min-h-[250px]
                sm:rounded-[20px]
                sm:p-6

                lg:min-h-[260px]
                lg:p-5

                xl:p-6
              "
            >
              {/* Decorative orbital lines */}

              <svg
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 -top-32 -z-10 h-[320px] w-[320px] opacity-60"
              >
                {Array.from(
                  { length: 12 },
                  (_, i) => (
                    <ellipse
                      key={i}
                      cx="160"
                      cy="160"
                      rx="150"
                      ry="70"
                      transform={`rotate(${i * 15} 160 160)`}
                      stroke="#b9dfbd"
                      strokeOpacity="0.1"
                      strokeWidth="0.8"
                    />
                  )
                )}
              </svg>

              {/* Soft green glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full bg-[#169650]/15 blur-[70px]"
              />

              {/* ==============================
                  PANEL TOP
              ============================== */}

              <div className="flex items-center justify-between gap-3">
                <Quote
                  size={36}
                  strokeWidth={1.1}
                  className="text-[#b4dcae] sm:h-10 sm:w-10"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-2 text-[10px] tabular-nums">
                  <span className="font-medium text-white">
                    {String(
                      activeIndex + 1
                    ).padStart(2, "0")}
                  </span>

                  <span className="text-white/35">
                    /
                  </span>

                  <span className="text-[#b6d1c5]">
                    {String(
                      filteredTestimonials.length
                    ).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* ==============================
                  ACTIVE QUOTATION
              ============================== */}

              <div
                aria-live="polite"
                aria-atomic="true"
                className="my-4 flex flex-1 flex-col justify-center"
              >
                <p className="mb-2.5 text-[8px] font-medium uppercase tracking-[0.15em] text-[#b4dcae] sm:text-[9px]">
                  {activePatient.category}
                </p>

                <blockquote className="font-serif text-[clamp(1.1rem,1.65vw,1.55rem)] font-normal italic leading-[1.45] tracking-[-0.025em] text-[#f4f8f0]">
                  &ldquo;{activePatient.excerpt}
                  &rdquo;
                </blockquote>
              </div>

              {/* ==============================
                  PATIENT INFORMATION
              ============================== */}

              <div className="border-t border-white/15 pt-3.5">
                <div className="flex items-center gap-3">
                  {/* Small patient portrait */}

                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20 sm:h-11 sm:w-11">
                    <PatientPortrait
                      key={activePatient.id}
                      patient={activePatient}
                      index={getPatientIndex(
                        activePatient.id
                      )}
                      sizes="44px"
                    />
                  </div>

                  {/* Patient name and story link */}

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[13px] font-medium tracking-[-0.01em] text-white sm:text-sm">
                      {activePatient.name}
                    </h3>

                    <button
                      type="button"
                      onClick={() =>
                        setModalPatient(
                          activePatient
                        )
                      }
                      className="group mt-1 inline-flex items-center gap-1.5 text-[10px] text-[#b4dcae] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[11px]"
                    >
                      Read full experience

                      <ArrowUpRight
                        size={12}
                        strokeWidth={1.6}
                        className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Previous / next buttons */}

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigatePatient("previous")
                      }
                      aria-label="Previous patient testimonial"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-[#10475d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowLeft
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        navigatePatient("next")
                      }
                      aria-label="Next patient testimonial"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9ead4] text-[#123f34] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowRight
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Story progress indicator */}

                <div
                  role="progressbar"
                  aria-label="Position in patient testimonials"
                  aria-valuemin={0}
                  aria-valuemax={
                    filteredTestimonials.length
                  }
                  aria-valuenow={activeIndex + 1}
                  className="mt-4 h-[2px] overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full bg-[#b4dcae] transition-[width] duration-300 motion-reduce:transition-none"
                    style={{
                      width: `${
                        ((activeIndex + 1) /
                          filteredTestimonials.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ==================================
              COMPACT BOTTOM EDITORIAL STRIP
          ================================== */}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#10475d]/10 pt-3 sm:mt-5">
            {/* Interaction hint */}

            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inset-0 rounded-full bg-[#169650]/20" />

                <span className="relative m-auto h-1.5 w-1.5 rounded-full bg-[#169650]" />
              </span>

              <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#426b5c] sm:text-[10px]">
                Every story matters
              </span>
            </div>

            {/* Mobile swipe instruction */}

            <div className="flex items-center gap-1.5 lg:hidden">
              <span className="text-[10px] text-[#64746b]">
                Swipe to explore
              </span>

              <ArrowRight
                size={12}
                strokeWidth={1.5}
                className="text-[#169650]"
                aria-hidden="true"
              />
            </div>

            {/* Desktop category count */}

            <div className="hidden items-center gap-3 lg:flex">
              <span className="text-[10px] text-[#64746b]">
                {sportsCount} Sports Medicine
              </span>

              <span className="h-1 w-1 rounded-full bg-[#169650]/60" />

              <span className="text-[10px] text-[#64746b]">
                {orthopaedicCount} Orthopaedic
                Rehabilitation
              </span>
            </div>
          </div>

          {/* Patient outcome disclaimer */}

          <p className="mt-2 text-[10px] leading-relaxed text-[#64746b]">
            Individual patient experiences.
            Treatment outcomes may vary.
          </p>
        </div>
      </section>

      {/* ======================================
          FULL TESTIMONIAL MODAL
      ====================================== */}

      {modalPatient && (
        <TestimonialModal
          key={modalPatient.id}
          patient={modalPatient}
          onClose={() => setModalPatient(null)}
        />
      )}
    </>
  );
}