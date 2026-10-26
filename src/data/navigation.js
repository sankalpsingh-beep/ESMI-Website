export const centreItems = [
  "Core Sports Medicine Surgery",
  "Orthobiologics & Regenerative Therapies",
  "Non-Surgical Sports Medicine",
  "Rehabilitation & Performance",
];

export const surgeryItems = [
  "Shoulder Arthroscopy — Latarjet / Bone Block",
  "AC Joint Reconstruction",
  "SLAP Repair & Biceps Tenodesis",
  "Rotator Cuff Repair — Arthroscopic",
  "Osteotomy Around the Knee (HTO / DFO)",
  "Meniscus Surgery — Repair and Partial Meniscectomy",
  "Ankle Arthroscopy",
  "Elbow Arthroscopy",
  "Hip Arthroscopy",
  "ACL Reconstruction — Arthroscopic",
  "Shoulder Arthroscopy — Bankart Repair",
  "Patellar & Quadriceps Tendon Repair",
  "Patellofemoral Stabilisation — MPFL Reconstruction",
  "Cartilage Restoration",
  "Meniscus Transplant (Allograft)",
  "Multi-ligament Knee Reconstruction",
];

export const teamItems = [
  "Dr. Barath Suresh",
  "Dr. Akshay Dhanda",
  "Dr. Shekar Mudramaiah",
  "Dr. Prajna Poonacha M",
  "Dr. Sathya Vamsi Krishna",
  "Dr. Kavana Acharya",
  "Dr. Gopakumar",
];

export const LOCATION_MAP_URL = "https://maps.app.goo.gl/rtmz2CEBRgNmAYLw5";

export const navigationItems = [
  {
    label: "Home",
    sectionId: "home",
  },
  {
    label: "About Us",
    sectionId: "about",
    dropdownId: "about",
    children: [
      { title: "What We Do", target: "about" },
      { title: "Our Team", path: "/team" },
    ],
  },
  {
    label: "Centre Of Excellence",
    sectionId: "centres",
    dropdownId: "centres",
    children: centreItems,
  },
  {
    label: "Core Sports Surgery",
    sectionId: "surgeries",
    dropdownId: "surgeries",
    children: surgeryItems,
  },
  {
    label: "Contact Us",
    sectionId: "contact",
    path: "/contact",
  },
];
