export interface AgendaDetailTrack {
  venue: string;
  trackTitle: string;
  timing?: string;
  description: string; // Concise summary without person names
}

export interface AgendaSession {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  venue: string;
  category:
    | "Ceremony"
    | "Plenary"
    | "Parallel Tracks"
    | "Networking"
    | "Wellness"
    | "Exhibition"
    | "Culture"
    | "Awards"
    | "Showcase"
    | "Valedictory"
    | "Check-in"
    | "Launch";
  dotColor: string; // Brand spectrum color
  accentBg: string;
  iconName:
    | "UserCheck"
    | "Sparkles"
    | "Store"
    | "Users2"
    | "Presentation"
    | "Music"
    | "Utensils"
    | "Landmark"
    | "Trophy"
    | "Briefcase"
    | "Sprout"
    | "Medal"
    | "Flag"
    | "Sunrise"
    | "Coffee";
  details: {
    heading: string;
    summary: string;
    tracks?: AgendaDetailTrack[];
  };
}

export interface AgendaDay {
  dayId: string;
  dayBadge: string;
  dayPillColor: string;
  tag: string;
  date: string;
  weekday: string;
  theme: string;
  allDayEvent?: {
    time: string;
    title: string;
    venue: string;
    description: string;
  };
  sessions: AgendaSession[];
}

export const agendaScheduleData: AgendaDay[] = [
  {
    dayId: "day-1",
    dayBadge: "DAY 01",
    dayPillColor: "from-[#FF7A00] to-[#E53935]",
    tag: "MERGE",
    weekday: "Saturday",
    date: "5 December 2026",
    theme: "Immersion, Grassroots Innovation & Industry Synergy",
    allDayEvent: {
      time: "11:00 – 18:00",
      title: "Startup Showcase",
      venue: "Startup Stalls",
      description:
        "All-day startup exhibition stalls showcasing conscious ventures and innovations.",
    },
    sessions: [
      {
        id: "d1-s1",
        time: "06:30 – 07:30",
        title: "Yoga and Meditation",
        subtitle: "Auroville Foundation",
        venue: "Across Campus",
        category: "Wellness",
        dotColor: "#E53935",
        accentBg: "#E53935",
        iconName: "Sunrise",
        details: {
          heading: "Yoga and Meditation",
          summary:
            "Morning mindfulness and yoga session hosted across the Auroville campus.",
        },
      },
      {
        id: "d1-s2",
        time: "08:00 – 09:15",
        title: "Registration",
        subtitle: "Badges and delegate kits",
        venue: "Registration Desk",
        category: "Check-in",
        dotColor: "#EA580C",
        accentBg: "#EA580C",
        iconName: "UserCheck",
        details: {
          heading: "Delegate Registration & Check-in",
          summary:
            "Collection of conclave badges, delegate kits, and venue orientation.",
        },
      },
      {
        id: "d1-s3",
        time: "09:30 – 10:45",
        title: "Inauguration",
        subtitle:
          "Classical welcome dance · Lamp lighting · Auroville Charter song · Vande Mataram",
        venue: "Sri Aurobindo Auditorium",
        category: "Ceremony",
        dotColor: "#D97706",
        accentBg: "#D97706",
        iconName: "Sparkles",
        details: {
          heading: "Conclave Inauguration Ceremony",
          summary:
            "Opening ceremony featuring cultural invocation, leadership addresses, and official conclave launch.",
        },
      },
      {
        id: "d1-s4",
        time: "10:45 – 11:15",
        title: "Startup Showcase Opening & Youth Bazaar Flag-off",
        subtitle: "Showcase walkthrough, tea & Youth Bazaar launch",
        venue: "Startup Stalls & Bharat Nivas Parking Lot",
        category: "Exhibition",
        dotColor: "#65A30D",
        accentBg: "#65A30D",
        iconName: "Store",
        details: {
          heading: "Exhibition Opening & Youth Bazaar Flag-off",
          summary:
            "Opening walkthrough of the Startup Showcase stalls with tea, alongside the Youth Bazaar flag-off.",
          tracks: [
            {
              venue: "Startup Stalls",
              trackTitle: "Startup Showcase Opening",
              timing: "10:45 – 11:15",
              description: "Official opening and walkthrough of the Startup Showcase stalls with morning tea.",
            },
            {
              venue: "Bharat Nivas Parking Lot",
              trackTitle: "Youth Bazaar Flag-off",
              timing: "10:45 – 11:15",
              description: "Official flag-off for the Youth Bazaar showcase.",
            },
          ],
        },
      },
      {
        id: "d1-s5",
        time: "11:30 – 13:30",
        title: "Parallel Sessions: Impact Talks, B2B & Roundtables",
        subtitle:
          "Impact & Inspire, Buyer–Seller Roundtables, Consulate Spotlight, Tourism Roundtable & IKS Workshop",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#059669",
        accentBg: "#059669",
        iconName: "Users2",
        details: {
          heading: "Morning Parallel Sessions",
          summary:
            "Concurrent impact talks, B2B roundtables, international consulate spotlights, and workshops across venues.",
          tracks: [
            {
              venue: "SAWCHU Hall",
              trackTitle: "Impact Talks: Micro-Enterprises, Garbha Vidya & Cultural Entrepreneurship",
              timing: "11:30 – 13:00",
              description:
                "Sessions covering grassroots micro-enterprises, Garbha Vidya: Time-tested Science for Modern Mothers, and Cultural Entrepreneurship.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "B2B Networking: Buyer–Seller Roundtables",
              timing: "11:30 – 13:00",
              description:
                "Corporates and industry host buyer desks while startups and MSMEs rotate as sellers.",
            },
            {
              venue: "Sri Aurobindo Auditorium",
              trackTitle: "Consulate Spotlight: Vietnam & Japan",
              timing: "11:30 – 13:00",
              description:
                "Dedicated international consulate spotlight sessions featuring delegates from Vietnam and Japan.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: Pondicherry – Preferred Destination for Sustainable & Mindful Tourism",
              timing: "11:30 – 13:30",
              description:
                "Stakeholder roundtable on advancing sustainable and mindful tourism in Puducherry.",
            },
            {
              venue: "Mezzanine Workshops",
              trackTitle: "Workshop: Indian Knowledge Systems",
              timing: "11:30 – 13:30",
              description:
                "Interactive workshop on Indian Knowledge Systems and practical frameworks.",
            },
          ],
        },
      },
      {
        id: "d1-s6",
        time: "13:00 – 14:00",
        title: "Lunch",
        subtitle: "Networking lunch across the grounds",
        venue: "Grounds",
        category: "Networking",
        dotColor: "#0D9488",
        accentBg: "#0D9488",
        iconName: "Utensils",
        details: {
          heading: "Conclave Networking Lunch",
          summary:
            "Midday lunch and informal networking across the conclave grounds.",
        },
      },
      {
        id: "d1-s7",
        time: "14:00 – 17:30",
        title: "Parallel Sessions: Panels, PitchFest & Experiences",
        subtitle:
          "Puducherry Innovation, Food Capitalism, Conscious Capital, PitchFest, Hydrogen & Immersion Tours",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#0284C7",
        accentBg: "#0284C7",
        iconName: "Presentation",
        details: {
          heading: "Afternoon Parallel Sessions",
          summary:
            "Panels, startup pitches, hydrogen roundtable, book launches, brand clinic, and enterprise immersion tours.",
          tracks: [
            {
              venue: "SAWCHU Hall",
              trackTitle: "Panels, Impact Talk & Book Launches",
              timing: "14:00 – 17:30",
              description:
                "Puducherry's Innovation Landscape, Thoughtful Food Capitalism, Wealth as a Universal Force, and Book Launches.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "PitchFest: Startup Pitches, Round 1",
              timing: "14:00 – 15:30",
              description:
                "Round 1 startup pitches presented before investors and ecosystem leaders.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: Hydrogen – The Fuel of the Future",
              timing: "14:00 – 15:30",
              description:
                "Expert roundtable on hydrogen energy innovation and future clean energy pathways.",
            },
            {
              venue: "Across Campus & Mezzanine",
              trackTitle: "Immersion Tours, Brand Clinic & Afternoon Tea",
              timing: "14:00 – 17:30",
              description:
                "Auroville enterprise immersion tours, Brand Clinic for Startups, complimentary Naturals foot reflexology, and tea.",
            },
          ],
        },
      },
      {
        id: "d1-s8",
        time: "17:30 – 19:30",
        title: "Rhythmic Energy in Concert",
        subtitle: "Sponsor address & National Anthem at 19:30",
        venue: "Sri Aurobindo Auditorium",
        category: "Culture",
        dotColor: "#7C3AED",
        accentBg: "#7C3AED",
        iconName: "Music",
        details: {
          heading: "Rhythmic Energy in Concert",
          summary:
            "Live evening concert featuring sponsor address and National Anthem by the band.",
        },
      },
      {
        id: "d1-s9",
        time: "19:30 – 21:00",
        title: "Networking Dinner",
        subtitle: "Light music under the tree",
        venue: "Networking Dinner Grounds",
        category: "Networking",
        dotColor: "#E11D48",
        accentBg: "#E11D48",
        iconName: "Utensils",
        details: {
          heading: "Evening Networking Dinner",
          summary:
            "Open-air networking dinner accompanied by light music under the tree.",
        },
      },
    ],
  },
  {
    dayId: "day-2",
    dayBadge: "DAY 02",
    dayPillColor: "from-[#0284C7] to-[#2563EB]",
    tag: "EMERGE",
    weekday: "Sunday",
    date: "6 December 2026",
    theme: "National Ecosystems, Governance & Conscious Enterprise",
    allDayEvent: {
      time: "09:30 – 15:30",
      title: "Startup Showcase",
      venue: "Startup Stalls",
      description:
        "Through-the-day Startup Showcase across the exhibition stalls.",
    },
    sessions: [
      {
        id: "d2-s1",
        time: "06:30 – 07:30",
        title: "Yoga and Meditation",
        subtitle: "Morning mindfulness session",
        venue: "Across Campus",
        category: "Wellness",
        dotColor: "#F43F5E",
        accentBg: "#F43F5E",
        iconName: "Sunrise",
        details: {
          heading: "Yoga and Meditation",
          summary:
            "Dawn yoga and meditation session across the Auroville campus.",
        },
      },
      {
        id: "d2-s2",
        time: "08:30 – 09:30",
        title: "Registration",
        subtitle: "Day 2 delegate check-in",
        venue: "Registration Desk",
        category: "Check-in",
        dotColor: "#EA580C",
        accentBg: "#EA580C",
        iconName: "UserCheck",
        details: {
          heading: "Day 2 Registration",
          summary:
            "Morning delegate check-in ahead of Day 2 plenary and parallel sessions.",
        },
      },
      {
        id: "d2-s3",
        time: "09:30 – 11:00",
        title: "National Ecosystems for Research & Innovations",
        subtitle:
          "Opening remarks, Day 1 recap, industry, PSA, state government & ecosystem partner addresses",
        venue: "Sri Aurobindo Auditorium",
        category: "Plenary",
        dotColor: "#D97706",
        accentBg: "#D97706",
        iconName: "Landmark",
        details: {
          heading: "National Ecosystems for Research & Innovations",
          summary:
            "Morning plenary with Day 1 recap and addresses from industry, Office of the PSA, state governments, and ecosystem impact partner.",
        },
      },
      {
        id: "d2-s4",
        time: "11:00 – 11:30",
        title: "Networking Tea",
        subtitle: "Mid-morning refreshments",
        venue: "Grounds",
        category: "Networking",
        dotColor: "#CA8A04",
        accentBg: "#CA8A04",
        iconName: "Coffee",
        details: {
          heading: "Networking Tea Break",
          summary:
            "Informal tea and networking across the grounds and startup stalls.",
        },
      },
      {
        id: "d2-s5",
        time: "11:30 – 13:30",
        title: "FWC Natural Awards & Parallel Sessions",
        subtitle:
          "FWC Natural Awards, Conscious Incubators Panel, Investor PitchFest & CSR Roundtable",
        venue: "Auditorium & Parallel Halls",
        category: "Awards",
        dotColor: "#16A34A",
        accentBg: "#16A34A",
        iconName: "Trophy",
        details: {
          heading: "FWC Natural Awards & Morning Parallel Tracks",
          summary:
            "Awards ceremony in the auditorium alongside panel, pitchfest, and CSR roundtable tracks.",
          tracks: [
            {
              venue: "Auditorium",
              trackTitle: "FWC Natural Awards",
              timing: "11:30 – 13:30",
              description:
                "Awards ceremony recognizing outstanding entrepreneurs and impact initiatives.",
            },
            {
              venue: "SAWCHU Hall",
              trackTitle: "Panel: Incubators as Factories of Conscious Business",
              timing: "11:30 – 12:45",
              description:
                "Panel examining how incubators nurture and scale conscious businesses.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "PitchFest: Startups Pitch to Investors",
              timing: "11:30 – 13:00",
              description:
                "Startup teams pitch directly to angel networks and venture investors.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: CSR for Social Transformation through Research & Innovation",
              timing: "11:30 – 13:00",
              description:
                "Roundtable exploring CSR collaboration in research-led social transformation.",
            },
          ],
        },
      },
      {
        id: "d2-s6",
        time: "13:00 – 14:00",
        title: "Lunch",
        subtitle: "Midday networking lunch",
        venue: "Grounds",
        category: "Networking",
        dotColor: "#0D9488",
        accentBg: "#0D9488",
        iconName: "Utensils",
        details: {
          heading: "Conclave Lunch",
          summary:
            "Midday lunch and networking across the conclave grounds.",
        },
      },
      {
        id: "d2-s7",
        time: "14:00 – 15:30",
        title: "Parallel Sessions: Wisdom, Sustainability, Investors & Consulates",
        subtitle:
          "Bharatiya Wisdom, Sustainable Practices, Investor Follow-ups, Consulate Spotlight & Women in STREAM",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#0891B2",
        accentBg: "#0891B2",
        iconName: "Sprout",
        details: {
          heading: "Afternoon Parallel Sessions",
          summary:
            "Panel and impact talks on Bharatiya wisdom and sustainability, investor follow-ups, consulate spotlight, and Women in STREAM roundtable.",
          tracks: [
            {
              venue: "SAWCHU Hall",
              trackTitle: "Panel: Bharatiya Wisdom for Startups & Impact Talk: Sustainable Practices",
              timing: "14:00 – 15:30",
              description:
                "Panel on Bharatiya Wisdom for Startups (14:00–15:00) followed by Sustainable Practices impact talk (15:00–15:30).",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "Investors: Investor–Startup Follow-ups",
              timing: "14:45 – 15:15",
              description:
                "Focused follow-up meetings between investors and startup founders.",
            },
            {
              venue: "Sri Aurobindo Auditorium",
              trackTitle: "Consulate Spotlight: Singapore, Malaysia & Nepal",
              timing: "14:00 – 15:30",
              description:
                "International consulate spotlight featuring delegations from Singapore, Malaysia, and Nepal.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: Women in STREAM: Enabling Gender-equal Opportunities",
              timing: "14:00 – 15:30",
              description:
                "Roundtable focused on enabling gender-equal opportunities across STREAM ecosystems.",
            },
          ],
        },
      },
      {
        id: "d2-s8",
        time: "15:30 – 15:50",
        title: "Products Launch",
        subtitle: "New product showcases at SAWCHU",
        venue: "SAWCHU Hall",
        category: "Launch",
        dotColor: "#2563EB",
        accentBg: "#2563EB",
        iconName: "Medal",
        details: {
          heading: "Products Launch",
          summary:
            "Dedicated product launch showcase session at SAWCHU Hall.",
        },
      },
      {
        id: "d2-s9",
        time: "15:50 – 17:30",
        title: "Closing Keynote, EMERGE for Good Winners & Valedictory",
        subtitle:
          "Keynote talk, EMERGE for Good winners, sustainability audit report, LoI & MoU signing",
        venue: "Sri Aurobindo Auditorium",
        category: "Valedictory",
        dotColor: "#7C3AED",
        accentBg: "#7C3AED",
        iconName: "Flag",
        details: {
          heading: "Closing Keynote & Valedictory Ceremony",
          summary:
            "Closing talk (15:50–16:10) followed by EMERGE for Good winners, sustainability audit report, LoI/MoU signing, vote of thanks, and National Anthem.",
        },
      },
      {
        id: "d2-s10",
        time: "17:30",
        title: "High Tea and Send-off",
        subtitle: "Closing refreshments",
        venue: "Grounds",
        category: "Networking",
        dotColor: "#C026D3",
        accentBg: "#C026D3",
        iconName: "Coffee",
        details: {
          heading: "High Tea and Send-off",
          summary:
            "Farewell high tea and send-off across the conclave grounds.",
        },
      },
    ],
  },
];
