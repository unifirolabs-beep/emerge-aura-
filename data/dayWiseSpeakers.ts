import { speakers, Speaker } from "./speaker";

export interface PanelSpeaker {
  id: string;
  name: string;
  role: "MODERATOR" | "PANELLIST";
  designation: string;
  img?: string;
  initials?: string;
}

export interface PanelSession {
  id: string;
  day: "dec5" | "dec6";
  dayLabel: string;
  dayDate: string;
  trackName: string;
  trackColor: "merge" | "emerge";
  topic: string;
  speakers: PanelSpeaker[];
}

export interface RoundTableModerator {
  id: string;
  name: string;
  role: string;
  designation: string;
  img?: string;
  initials?: string;
}

export interface RoundTableItem {
  id: string;
  number: string;
  badgeLabel: string;
  venueLabel: string;
  headerBg: string;
  topic: string;
  moderators: RoundTableModerator[];
  participants: string;
}

export const dayWiseSessions: PanelSession[] = [
  // ==========================================
  // SATURDAY 5 DECEMBER · MERGE
  // ==========================================
  {
    id: "session-puducherry-innovation",
    day: "dec5",
    dayLabel: "Saturday 5 December",
    dayDate: "5 December 2026",
    trackName: "Merge",
    trackColor: "merge",
    topic:
      "Insights from the Past for the Future of Puducherry's Innovation Landscape",
    speakers: [
      {
        id: "prof-y-venkata-rao",
        name: "Prof. (Dr.) Y Venkata Rao",
        role: "MODERATOR",
        designation:
          "Professor, Tourism Studies, and Dean, Students' Welfare, Pondicherry University",
        img: "/images/speakers/5th dec speakers/Prof. (Dr.) Y Venkata Rao.png",
      },
      {
        id: "dr-saravanan-sundaramoorthy",
        name: "Dr. Saravanan Sundaramoorthy",
        role: "PANELLIST",
        designation: "Convenor, FICCI Puducherry; Founder, Skill Angels",
        img: "/images/speakers/6th december/Dr. Saravanan Sundaramoorthy.png",
      },
      {
        id: "dr-mohammad-adil",
        name: "Dr. Mohammad Adil",
        role: "PANELLIST",
        designation: "Managing Director, Bangalore Bioinnovation Centre",
        img: "/images/speakers/6th december/Dr. Mohammad Adil.png",
      },
      {
        id: "b-shaheena",
        name: "B Shaheena",
        role: "PANELLIST",
        designation:
          "Programme Specialist, Office of the Principal Scientific Adviser (PSA), Government of India",
        img: "/images/speakers/6th december/B Shaheena.png",
      },
    ],
  },
  {
    id: "session-wealth-aurobindo",
    day: "dec5",
    dayLabel: "Saturday 5 December",
    dayDate: "5 December 2026",
    trackName: "Merge",
    trackColor: "merge",
    topic: "Wealth as a Universal Force: Sri Aurobindo and Conscious Capital",
    speakers: [
      {
        id: "uma-haimavati",
        name: "Uma Haimavati",
        role: "MODERATOR",
        designation:
          "Community Entrepreneur | Conscious Living Mentor | Founder, Upasana",
        img: "/images/speakers/5th dec speakers/Uma Haimavati.png",
        initials: "UH",
      },
      {
        id: "manoj-pavitran",
        name: "Manoj Pavitran",
        role: "PANELLIST",
        designation: "Co-Founder, Purnam Centre for Integrality, Auroville",
        img: "/images/speakers/5th dec speakers/Manoj Pavitran.png",
      },
      {
        id: "toine-van-megen",
        name: "Toine van Megen",
        role: "PANELLIST",
        designation: "Co-Founder, Auroville Consulting, Auroville",
        img: "/images/speakers/5th dec speakers/Toine van Megen.png",
      },
      {
        id: "lakshay-dharan",
        name: "Lakshay Dharan",
        role: "PANELLIST",
        designation:
          "Artist, Filmmaker & Strategic Communicator | Auroville",
        img: "/images/speakers/5th dec speakers/Lakshay Dharan.png",
        initials: "LD",
      },
    ],
  },
  {
    id: "session-hydrogen",
    day: "dec5",
    dayLabel: "Saturday 5 December",
    dayDate: "5 December 2026",
    trackName: "Merge",
    trackColor: "merge",
    topic: "Hydrogen: Fuel of the Future",
    speakers: [
      {
        id: "karunanidhi-kasinathan",
        name: "Karunanidhi Kasinathan",
        role: "MODERATOR",
        designation: "Founder & Chairman, KCCS India Pvt. Ltd.",
        img: "/images/speakers/5th dec speakers/Karunanidhi Kasinathan.png",
      },
      {
        id: "dr-r-velraj",
        name: "Dr. R. Velraj",
        role: "PANELLIST",
        designation: "Former Vice Chancellor, Anna University",
        img: "/images/speakers/5th dec speakers/Dr. R. Velraj.png",
      },
      {
        id: "dr-balasubramanian-vengatesan",
        name: "Dr. Balasubramanian Vengatesan",
        role: "PANELLIST",
        designation:
          "Global Advisor – Energy, Pharma & Education, K-KCCS India Pvt. Ltd",
        img: "/images/speakers/5th dec speakers/Dr. Balasubramanian Vengatesan.png",
      },
      {
        id: "dr-gurumoorthy-chandrasekharan",
        name: "Dr. Gurumoorthy Chandrasekharan",
        role: "PANELLIST",
        designation: "Chief Technology Officer (CTO), H₂ Innovation India",
        img: "/images/speakers/5th dec speakers/Dr. Gurumoorthy Chandrasekharan.png",
      },
    ],
  },

  // ==========================================
  // SUNDAY 6 DECEMBER · EMERGE
  // ==========================================
  {
    id: "session-incubators",
    day: "dec6",
    dayLabel: "Sunday 6 December",
    dayDate: "6 December 2026",
    trackName: "Emerge",
    trackColor: "emerge",
    topic: "Incubators as Factories of Conscious Business",
    speakers: [
      {
        id: "prof-pallav-baruah",
        name: "Prof. Pallav Baruah",
        role: "MODERATOR",
        designation:
          "Professor, Sri Sathya Sai Institute of Higher Learning (SSSIHL)",
        img: "/images/speakers/6th december/Prof. Pallav Baruah.png",
      },
      {
        id: "dr-c-chandramouli",
        name: "Dr. C. Chandramouli",
        role: "PANELLIST",
        designation:
          "CEO, Atal Incubation Centre, Sri Krishnadevaraya University (AIC-SKU), Anantapur",
        img: "/images/speakers/6th december/Dr. C. Chandramouli.png",
      },
      {
        id: "mohammad-azhar",
        name: "Mohammad Azhar",
        role: "PANELLIST",
        designation: "Practice Lead, Entrepreneurship, TechnoServe",
        img: "/images/speakers/6th december/Mohammad Azhar.png",
      },
      {
        id: "periasamy-s",
        name: "Periasamy S",
        role: "PANELLIST",
        designation:
          "Advisor, AIC-NIFT TEA Incubation Centre for Textiles and Apparels, Tiruppur",
        img: "/images/speakers/6th december/Periasamy S.png",
      },
      {
        id: "shalabh-mittal",
        name: "Shalabh Mittal",
        role: "PANELLIST",
        designation:
          "CEO, School for Social Entrepreneurs India (SSE India)",
        img: "/images/speakers/6th december/Shalabh Mittal.png",
      },
    ],
  },
  {
    id: "session-bharatiya-wisdom",
    day: "dec6",
    dayLabel: "Sunday 6 December",
    dayDate: "6 December 2026",
    trackName: "Emerge",
    trackColor: "emerge",
    topic: "Bharatiya Wisdom for Startups",
    speakers: [
      {
        id: "dr-sai-giridhar",
        name: "Dr. Sai Giridhar",
        role: "MODERATOR",
        designation: "Chief Values Officer, SKM Organics; Values Coach",
        img: "/images/speakers/5th dec speakers/Dr. Sai Giridhar.png",
      },
      {
        id: "prof-vinay-pandurang-kulkarni",
        name: "Prof. Vinay Pandurang Kulkarni",
        role: "PANELLIST",
        designation:
          "Founder & CEO, ALCHMI; Adjunct Faculty, RV Institute of Management; Founder, IKS Conclaves and Upadesha Academy",
        img: "/images/speakers/5th dec speakers/Prof. Vinay Pandurang Kulkarni.png",
      },
      {
        id: "arun-janarthanan",
        name: "Arun Janarthanan",
        role: "PANELLIST",
        designation:
          "Technology Director, HCLTech; passionate about bringing technologies to the villages; Silicon Architect & Mathematician",
        img: "/images/speakers/5th dec speakers/Arun Janarthanan.png",
      },
      {
        id: "anantha-narayana-das",
        name: "His Servant Anantha Narayana Das (Dr Prof Karthik Ramesh)",
        role: "PANELLIST",
        designation: "Middle East CEO & Group CGO, Tabhi AI",
        img: "/images/speakers/6th december/Dr Prof Karthik Ramesh).png",
      },
    ],
  },
];

// ==========================================
// ROUND TABLES · 5 AND 6 DECEMBER ("Around the table")
// ==========================================
export const roundTables: RoundTableItem[] = [
  {
    id: "rt-01",
    number: "01",
    badgeLabel: "ROUND TABLE 01",
    venueLabel: "CSR · PROGRESS HALL",
    headerBg: "#0D3B66",
    topic: "CSR for Social Transformation through Research & Innovation",
    moderators: [
      {
        id: "nalini-padmanabhan",
        name: "CA Smt Nalini Padmanabhan",
        role: "MODERATOR",
        designation:
          "Director, Canara Bank and Mangalore SEZ; Chairperson, Infinite Seva Foundation",
        img: "/images/speakers/around the table/CA Smt Nalini Padmanabhan.png",
      },
      {
        id: "km-padmanabhan",
        name: "K M Padmanabhan",
        role: "MODERATOR",
        designation: "Former Director, ONGC",
        img: "/images/speakers/around the table/K M Padmanabhan.png",
      },
    ],
    participants:
      "Startups, Incubators, Industry, Civil society, Investors, OPSA",
  },
  {
    id: "rt-02",
    number: "02",
    badgeLabel: "ROUND TABLE 02",
    venueLabel: "PROGRESS HALL",
    headerBg: "#8C6D23",
    topic: "Women in STREAM – enabling gender-equal opportunities",
    moderators: [
      {
        id: "sreepriya-kowshik",
        name: "Sreepriya Kowshik",
        role: "MODERATOR",
        designation: "Pinaka Innovations",
        img: "/images/speakers/around the table/Sreepriya Kowshik.png",
      },
    ],
    participants:
      "Academia, Startups, Scientists, Policymakers and Industry, OPSA",
  },
  {
    id: "rt-03",
    number: "03",
    badgeLabel: "ROUND TABLE 03",
    venueLabel: "PROGRESS HALL",
    headerBg: "#2A7B4C",
    topic:
      "Pondicherry – preferred destination for sustainable and mindful tourism",
    moderators: [
      {
        id: "rt-venkata-rao",
        name: "Prof. Y. Venkata Rao",
        role: "MODERATOR",
        designation: "Professor of Tourism Studies, Pondicherry University",
        img: "/images/speakers/around the table/venkata rao.png",
      },
    ],
    participants:
      "Government, Startups, Investors, MSMEs, Entrepreneurs, Policymakers, FICCI",
  },
  {
    id: "rt-04",
    number: "04",
    badgeLabel: "ROUND TABLE 04",
    venueLabel: "CONSULATES · SRI AUROBINDO AUDITORIUM",
    headerBg: "#5B3E8C",
    topic: "Global Partnerships for Sustainable Businesses",
    moderators: [
      {
        id: "rt-tba",
        name: "To be announced",
        role: "MODERATOR",
        designation: "",
      },
    ],
    participants:
      "OPSA, representatives from consulates, Government, Industry, FICCI",
  },
];

// Combined deduplicated list of ALL speakers across Featured, Panel Discussions, and Round Tables
export const allConclaveSpeakers: Speaker[] = (() => {
  const seen = new Set<string>();
  const combined: Speaker[] = [];

  const normalize = (name: string) =>
    name
      .toLowerCase()
      .replace(/\(dr\.?\)|prof\.?|dr\.?|ca\s+smt/gi, "")
      .replace(/[^a-z0-9]/g, "");

  for (const spk of speakers) {
    seen.add(normalize(spk.name));
    combined.push(spk);
  }

  for (const session of dayWiseSessions) {
    for (const p of session.speakers) {
      const key = normalize(p.name);
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push({
        id: p.id,
        name: p.name,
        designation: p.designation,
        img: p.img,
        initials: p.initials,
        category: "Panel Speaker",
      });
    }
  }

  for (const rt of roundTables) {
    for (const m of rt.moderators) {
      if (m.name.toLowerCase().includes("to be announced")) continue;
      const key = normalize(m.name);
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push({
        id: m.id,
        name: m.name,
        designation: m.designation,
        img: m.img,
        initials: m.initials,
        category: "Round Table Moderator",
      });
    }
  }

  return combined;
})();
