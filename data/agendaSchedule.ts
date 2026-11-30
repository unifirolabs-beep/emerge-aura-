export interface AgendaDetailTrack {
  venue: string;
  trackTitle: string;
  timing?: string;
  description: string; // 2 lines concise summary of what will happen
}

export interface AgendaSession {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  venue: string;
  category: "Ceremony" | "Plenary" | "Parallel Tracks" | "Networking" | "Wellness" | "Exhibition" | "Culture" | "Awards" | "Showcase" | "Valedictory" | "Check-in";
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
    heading: string; // Heading about what will happen
    summary: string; // Concise 2 lines information
    tracks?: AgendaDetailTrack[]; // Sub-sessions/parallel halls if any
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
      title: "Startup Showcase & Desks",
      venue: "Startup Stalls",
      description: "60 dedicated startup stalls and demonstration desks open all day for founder-investor interactions and technology demos.",
    },
    sessions: [
      {
        id: "d1-s1",
        time: "06:30 – 07:30",
        title: "Yoga and Meditation",
        subtitle: "Auroville Foundation morning mindfulness alignment",
        venue: "Across Campus",
        category: "Wellness",
        dotColor: "#E53935",
        accentBg: "#E53935",
        iconName: "Sunrise",
        details: {
          heading: "Mindful Morning Alignment",
          summary: "Rejuvenating dawn yoga and guided meditation amidst the tranquil natural surroundings of Auroville to ground delegates before conclave activities begin.",
        },
      },
      {
        id: "d1-s2",
        time: "08:00 – 09:15",
        title: "Registration & Welcome Desk",
        subtitle: "Badges, delegate kits, and venue orientation",
        venue: "Registration Desk",
        category: "Check-in",
        dotColor: "#EA580C",
        accentBg: "#EA580C",
        iconName: "UserCheck",
        details: {
          heading: "Delegate Check-in & Materials Handout",
          summary: "Welcome desk opens for attendees, founders, speakers, and investors to receive credentials, delegate kits, and session guide materials.",
        },
      },
      {
        id: "d1-s3",
        time: "09:30 – 10:45",
        title: "Conclave Inauguration",
        subtitle: "Ceremonial opening, lamp lighting & leadership addresses",
        venue: "Sri Aurobindo Auditorium",
        category: "Ceremony",
        dotColor: "#D97706",
        accentBg: "#D97706",
        iconName: "Sparkles",
        details: {
          heading: "Official Inauguration Ceremony",
          summary: "Ceremonial lamp lighting, Auroville Charter song, and Vande Mataram followed by addresses from convenors and government leadership setting the conclave vision.",
        },
      },
      {
        id: "d1-s4",
        time: "10:45 – 11:15",
        title: "Startup Showcase Walkthrough & Tea",
        subtitle: "Chief Guest opens and walks the Startup Showcase",
        venue: "Startup Stalls & Grounds",
        category: "Exhibition",
        dotColor: "#65A30D",
        accentBg: "#65A30D",
        iconName: "Store",
        details: {
          heading: "Exhibition Inauguration & Morning Tea",
          summary: "Official walkthrough of 60 startup demonstration stalls by the Chief Guest, accompanied by informal networking and morning tea on the grounds.",
        },
      },
      {
        id: "d1-s5",
        time: "11:30 – 13:30",
        title: "Parallel Sessions: Impact Talks, B2B & Roundtables",
        subtitle: "Four concurrent tracks across impact enterprise, B2B desks, and heritage wisdom",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#059669",
        accentBg: "#059669",
        iconName: "Users2",
        details: {
          heading: "Four Concurrent Ecosystem Tracks",
          summary: "Attendees choose between four focused parallel tracks spanning commercial buyer-seller matchmaking, grassroots impact, and heritage systems.",
          tracks: [
            {
              venue: "SAWCHU Hall",
              trackTitle: "Impact & Inspire: Grassroots to Global",
              timing: "11:30 – 12:30",
              description: "Inspiring impact talks on scaling micro-enterprises from backyards to building world-class assistive mobility innovations.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "B2B Networking: Buyer-Seller Roundtables",
              timing: "11:30 – 13:00",
              description: "Structured corporate matchmaking where industry leaders host buyer desks and emerging MSMEs rotate to pitch solutions.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: Women in STREAM",
              timing: "11:30 – 13:30",
              description: "Roundtable bringing together scientific researchers, startup founders, and academia to champion women leaders in technology.",
            },
            {
              venue: "Mezzanine Workshops",
              trackTitle: "Workshop: Indian Knowledge Systems",
              timing: "11:30 – 13:30",
              description: "Interactive session exploring Bharatiya knowledge frameworks and applying timeless principles to modern venture building.",
            },
          ],
        },
      },
      {
        id: "d1-s6",
        time: "13:00 – 14:00",
        title: "Networking Lunch",
        subtitle: "Curated community dining across the gardens",
        venue: "Conclave Grounds",
        category: "Networking",
        dotColor: "#0D9488",
        accentBg: "#0D9488",
        iconName: "Utensils",
        details: {
          heading: "Midday Networking & Refreshments",
          summary: "Communal lunch served in the campus garden grounds, providing space for unstructured conversations between delegates and investors.",
        },
      },
      {
        id: "d1-s7",
        time: "14:00 – 17:30",
        title: "Parallel Sessions: Panels, PitchFest & Immersion",
        subtitle: "Founder pitches, sustainable energy panels, brand clinic & campus walks",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#0284C7",
        accentBg: "#0284C7",
        iconName: "Presentation",
        details: {
          heading: "Afternoon Deep-Dive Tracks & Campus Experiences",
          summary: "Diverse afternoon sessions featuring investor pitch rounds, sustainability panels, founder positioning workshops, and campus immersion walks.",
          tracks: [
            {
              venue: "Bhumika Hall",
              trackTitle: "PitchFest: Startup Pitches (Round 1)",
              timing: "14:00 – 15:30",
              description: "Curated startups present their market-ready solutions live before venture funds and angel networks for seed investment.",
            },
            {
              venue: "SAWCHU Hall",
              trackTitle: "Panels: Bharatiya Wisdom & Cultural Capital",
              timing: "14:00 – 17:30",
              description: "Panels exploring cultural enterprise funding, indigenous wisdom for founders, followed by India Book Club releases.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Panels: Tourism Growth & Hydrogen Energy",
              timing: "14:00 – 16:30",
              description: "Roundtables on sustainable regional tourism development followed by an in-depth panel on hydrogen as the fuel of the future.",
            },
            {
              venue: "Across Campus",
              trackTitle: "Experiences: Enterprise Tours & Open Mic",
              timing: "14:00 – 17:30",
              description: "Guided immersion walks to Auroville enterprises, brand positioning clinics for founders, and an open mic under the tree.",
            },
          ],
        },
      },
      {
        id: "d1-s8",
        time: "17:30 – 19:30",
        title: "Rhythmic Energy in Concert",
        subtitle: "Conclave musical celebration & sponsor address",
        venue: "Sri Aurobindo Auditorium",
        category: "Culture",
        dotColor: "#7C3AED",
        accentBg: "#7C3AED",
        iconName: "Music",
        details: {
          heading: "Evening Cultural Musical Celebration",
          summary: "A vibrant live musical performance bringing together conclave delegates, concluding with sponsor remarks and the National Anthem.",
        },
      },
      {
        id: "d1-s9",
        time: "19:30 – 21:00",
        title: "Networking Dinner",
        subtitle: "Light acoustic music under the tree",
        venue: "Conclave Grounds",
        category: "Networking",
        dotColor: "#E11D48",
        accentBg: "#E11D48",
        iconName: "Utensils",
        details: {
          heading: "Conclave Evening Dinner & Mixer",
          summary: "Relaxed open-air dinner with ambient acoustic music under the trees, fostering deep syndicate conversations and partnerships.",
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
    theme: "Governance, Ecosystem Catalysis & Puducherry",
    allDayEvent: {
      time: "09:30 – 15:30",
      title: "Startup Showcase & Single-Window Desks",
      venue: "Startup Stalls",
      description: "Continuous exhibition with single-window institutional facilitation desks from GeM, DPIIT, and MSME ministries.",
    },
    sessions: [
      {
        id: "d2-s1",
        time: "06:30 – 07:30",
        title: "Yoga and Meditation",
        subtitle: "Dawn mindfulness and reflection across campus",
        venue: "Across Campus",
        category: "Wellness",
        dotColor: "#F43F5E",
        accentBg: "#F43F5E",
        iconName: "Sunrise",
        details: {
          heading: "Dawn Mindfulness & Movement",
          summary: "Morning breathwork and meditation amidst nature to foster mental focus and energy for the conclave's final day.",
        },
      },
      {
        id: "d2-s2",
        time: "08:30 – 09:30",
        title: "Registration & Single-Window Desks",
        subtitle: "Check-in and ministry facilitation desks open",
        venue: "Registration Desk",
        category: "Check-in",
        dotColor: "#EA580C",
        accentBg: "#EA580C",
        iconName: "UserCheck",
        details: {
          heading: "Morning Check-in & Ministry Consultation",
          summary: "Attendee check-in opens alongside single-window desks offering direct guidance on GeM portal listing, DPIIT recognition, and MSME schemes.",
        },
      },
      {
        id: "d2-s3",
        time: "09:30 – 11:00",
        title: "Government as Enabler for Mindful Business",
        subtitle: "Industry keynote, Office of the PSA, and state government addresses",
        venue: "Sri Aurobindo Auditorium",
        category: "Plenary",
        dotColor: "#D97706",
        accentBg: "#D97706",
        iconName: "Landmark",
        details: {
          heading: "Government & Industry Policy Plenary",
          summary: "Keynote addresses and Day 1 recap focusing on policy support, scientific alliances, and government collaboration needed to accelerate conscious startups.",
        },
      },
      {
        id: "d2-s4",
        time: "11:00 – 11:30",
        title: "Networking Tea Break",
        subtitle: "Mid-morning refreshments in the conclave gardens",
        venue: "Conclave Grounds",
        category: "Networking",
        dotColor: "#CA8A04",
        accentBg: "#CA8A04",
        iconName: "Coffee",
        details: {
          heading: "Networking Tea & Stalls Interaction",
          summary: "Informal tea break connecting delegates and industry leaders across the outdoor exhibition booths and demonstration desks.",
        },
      },
      {
        id: "d2-s5",
        time: "11:30 – 13:30",
        title: "Ananda Vikatan Awards & Parallel Sessions",
        subtitle: "Conclave awards ceremony, investor pitchfest & CSR roundtables",
        venue: "Auditorium & Parallel Halls",
        category: "Awards",
        dotColor: "#16A34A",
        accentBg: "#16A34A",
        iconName: "Trophy",
        details: {
          heading: "Conclave Awards & Morning Innovation Tracks",
          summary: "Celebration of impactful entrepreneurship alongside parallel tracks for investor pitching, CSR alliances, and regional policy.",
          tracks: [
            {
              venue: "Auditorium",
              trackTitle: "Ananda Vikatan Awards Ceremony",
              timing: "11:30 – 13:30",
              description: "Prestigious recognition celebrating outstanding conscious innovators, visionary founders, and impactful grassroots enterprises.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "PitchFest: Startups Pitch to Investors",
              timing: "11:30 – 13:00",
              description: "Curated startups present investment propositions directly to leading angel syndicates, venture networks, and seed funds.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Roundtable: CSR Heads & Office of the PSA",
              timing: "11:30 – 13:00",
              description: "Keynote and strategic dialogue between corporate CSR leadership, incubators, and impact startups to scale grassroots initiatives.",
            },
            {
              venue: "SAWCHU Hall",
              trackTitle: "Panel: Puducherry Innovation Landscape",
              timing: "11:30 – 13:00",
              description: "Retrospective and future roadmap panel evaluating regional innovation ecosystems alongside state startup mission leaders.",
            },
          ],
        },
      },
      {
        id: "d2-s6",
        time: "13:00 – 14:00",
        title: "Conclave Lunch",
        subtitle: "Midday community lunch & delegate networking",
        venue: "Conclave Grounds",
        category: "Networking",
        dotColor: "#0D9488",
        accentBg: "#0D9488",
        iconName: "Utensils",
        details: {
          heading: "Conclave Midday Lunch",
          summary: "Curated garden lunch break offering delegates and founders an opportunity to reflect on morning sessions and discuss potential partnerships.",
        },
      },
      {
        id: "d2-s7",
        time: "14:00 – 15:15",
        title: "Parallel Sessions: Impact Talks & Global Roundtables",
        subtitle: "Conscious incubators, deal-room follow-ups & consulate roundtable",
        venue: "Multiple Venues",
        category: "Parallel Tracks",
        dotColor: "#0891B2",
        accentBg: "#0891B2",
        iconName: "Sprout",
        details: {
          heading: "Afternoon Deal Rooms & Diplomatic Dialogue",
          summary: "Targeted sessions on fostering conscious incubation hubs, private investor deal rooms, and international diplomatic collaboration.",
          tracks: [
            {
              venue: "SAWCHU Hall",
              trackTitle: "Incubators as Factories of Conscious Business",
              timing: "14:00 – 15:15",
              description: "Impact talk on human capital investment followed by a panel on designing incubation hubs for conscious enterprises.",
            },
            {
              venue: "Bhumika Hall",
              trackTitle: "Investor-Startup Deal Room Follow-ups",
              timing: "14:45 – 15:15",
              description: "Dedicated one-on-one deal room interactions between interested investors and founders following the morning pitch session.",
            },
            {
              venue: "Progress Hall",
              trackTitle: "Consulate Roundtable: Global Innovation",
              timing: "14:45 – 15:15",
              description: "International diplomatic roundtable exploring cross-border green technology, global market access, and trade alliances.",
            },
          ],
        },
      },
      {
        id: "d2-s8",
        time: "15:15 – 15:45",
        title: "EMERGE for Good Winners Showcase",
        subtitle: "Innovation Challenge finalists present their working MVPs",
        venue: "Sri Aurobindo Auditorium",
        category: "Showcase",
        dotColor: "#2563EB",
        accentBg: "#2563EB",
        iconName: "Medal",
        details: {
          heading: "Student Innovation MVPs Live on Stage",
          summary: "Winning student and researcher teams from the EMERGE for Good Innovation Challenge take the main stage to demonstrate their working MVPs.",
        },
      },
      {
        id: "d2-s9",
        time: "15:45 – 17:30",
        title: "Valedictory Ceremony & MoU Signings",
        subtitle: "Strategic signings, sustainability audit report & closing remarks",
        venue: "Sri Aurobindo Auditorium",
        category: "Valedictory",
        dotColor: "#7C3AED",
        accentBg: "#7C3AED",
        iconName: "Flag",
        details: {
          heading: "Grand Conclave Valedictory",
          summary: "Signing of institutional MoUs and Letters of Intent, presentation of the event sustainability audit report, closing remarks, and National Anthem.",
        },
      },
      {
        id: "d2-s10",
        time: "17:30",
        title: "High Tea & Conclave Send-off",
        subtitle: "Farewell refreshments & closing conversations",
        venue: "Conclave Grounds",
        category: "Networking",
        dotColor: "#C026D3",
        accentBg: "#C026D3",
        iconName: "Coffee",
        details: {
          heading: "Farewell Gathering & Send-off",
          summary: "Closing high tea gathering celebrating new partnerships, commitments, and the journey forward beyond the conclave.",
        },
      },
    ],
  },
];
