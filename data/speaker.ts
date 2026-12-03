export interface Speaker {
  id: string;
  img?: string;
  initials?: string;
  name: string;
  designation: string;
  category?: "Confirmed & Prospective" | "Panel Speaker" | "Round Table Moderator";
}

export type speaker = Speaker;

// 21 Featured Speakers ("Who you will hear")
export const speakers: Speaker[] = [
  {
    id: "rangaswamy",
    img: "/images/speakers/Thiru N. Rangaswamy.png",
    name: "Thiru N. Rangaswamy",
    designation: "Hon'ble Chief Minister, Govt. of Puducherry",
    category: "Confirmed & Prospective",
  },
  {
    id: "jayanti-ravi",
    img: "/images/speakers/Dr. Jayanti S. Ravi IAS.png",
    name: "Dr. Jayanti S. Ravi, IAS",
    designation: "Secretary, Auroville Foundation",
    category: "Confirmed & Prospective",
  },
  {
    id: "ashok-kumar",
    img: "/images/speakers/Dr CK Ashok Kumar.png",
    name: "Dr CK Ashok Kumar",
    designation: "Convenor, EMERGE AURO; Founder, First World Community",
    category: "Confirmed & Prospective",
  },
  {
    id: "sapna-poti",
    img: "/images/speakers/Dr. Sapna Poti.png",
    name: "Dr. Sapna Poti",
    designation:
      "Director, Strategic Alliances, Principal Scientific Adviser Office, GOI",
    category: "Confirmed & Prospective",
  },
  {
    id: "r-sudarsan",
    img: "/images/speakers/Sri R Sudarsan.png",
    name: "Sri R Sudarsan",
    designation: "Joint Director & Head, FICCI Tamil Nadu State Council",
    category: "Confirmed & Prospective",
  },
  {
    id: "prakash-babu",
    img: "/images/speakers/Prof. (Dr.) P. Prakash Babu.png",
    name: "Prof. (Dr.) P. Prakash Babu",
    designation: "Vice-Chancellor, Pondicherry University",
    category: "Confirmed & Prospective",
  },
  {
    id: "nityeshananda",
    img: "/images/speakers/Swami Nityeshananda.png",
    name: "Swami Nityeshananda",
    designation: "Monk-in-Charge, Ramakrishna Math, Puducherry",
    category: "Confirmed & Prospective",
  },
  {
    id: "kishore-menon",
    img: "/images/speakers/Shri Kishore Menon.png",
    name: "Shri Kishore Menon",
    designation: "Positioning Strategist",
    category: "Confirmed & Prospective",
  },
  {
    id: "kumaravel",
    img: "/images/speakers/C K Kumaravel.png",
    name: "C K Kumaravel",
    designation: "Co-founder & CMD, Naturals Salon & Spa",
    category: "Confirmed & Prospective",
  },
  {
    id: "mananathan",
    img: "/images/speakers/R. Mananathan.png",
    name: "R. Mananathan",
    designation: "Chairman, Manatec Group",
    category: "Confirmed & Prospective",
  },
  {
    id: "ezhilmaran",
    img: "/images/speakers/Ezhilmaran Arumugam.png",
    name: "Ezhilmaran Arumugam",
    designation: "Director, Axis Global Automation",
    category: "Confirmed & Prospective",
  },
  {
    id: "sivakumar",
    img: "/images/speakers/Sivakumar Govindassamy.png",
    name: "Sivakumar Govindassamy",
    designation: "Founder & CEO, IINVSYS",
    category: "Confirmed & Prospective",
  },
  {
    id: "rajendran",
    img: "/images/speakers/rajendran dandapani.png",
    name: "Rajendran Dandapani",
    designation: "Business Solutions Evangelist at Zoho Corp",
    category: "Confirmed & Prospective",
  },
  {
    id: "sundararaman",
    img: "/images/speakers/Sundararaman M.png",
    name: "Sundararaman M",
    designation: "Veteran Technologist & Industrial Entrepreneur",
    category: "Confirmed & Prospective",
  },
  {
    id: "shivakiran",
    img: "/images/speakers/Dr (Inv) Shivakiran Makam.png",
    name: "Dr Shivakiran Makam",
    designation:
      "Co-Convenor, EMERGE AURO; Director, Section Infin-8 Foundation",
    category: "Confirmed & Prospective",
  },
  {
    id: "anand-kannan",
    img: "/images/speakers/Anand Kannan.png",
    name: "Anand Kannan",
    designation: "National Director, IFIA Bharat",
    category: "Confirmed & Prospective",
  },
  {
    id: "selvarajan",
    img: "/images/speakers/Dr. Selvarajan.png",
    name: "Dr. Selvarajan",
    designation: "Senior Consultant Paediatric Surgeon",
    category: "Confirmed & Prospective",
  },
  {
    id: "chandra-mishra",
    img: "/images/speakers/Chandra Mishra.png",
    name: "Chandra Mishra",
    designation: "Founder, Beggars Corporation",
    category: "Confirmed & Prospective",
  },
  {
    id: "kaviarasu",
    img: "/images/speakers/Dr. Kaviarasu Balakrishnan.png",
    name: "Dr. Kaviarasu Balakrishnan",
    designation:
      "Founder & MD, Manushyaa Blossom, Kattam Intelligence, Quantum Fusion",
    category: "Confirmed & Prospective",
  },
  {
    id: "vijayalakshmi",
    img: "/images/speakers/Vijayalakshmi Karuppasamy.png",
    name: "Vijayalakshmi Karuppasamy",
    designation: "Fox Ventures, India & Japan",
    category: "Confirmed & Prospective",
  },
  {
    id: "andhal-bhaskar",
    img: "/images/speakers/Dr Andhal Bhaskar.png",
    name: "Dr Andhal Bhaskar",
    designation:
      "Obstetrician, gynecologist, infertility specialist, and author",
    category: "Confirmed & Prospective",
  },
];

export const speaker = speakers;
