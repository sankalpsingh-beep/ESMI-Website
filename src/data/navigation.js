export const centreItems = [
  "Core Sports Medicine Surgery",
  "Orthobiologics & Regenerative Therapies",
  "Non-Surgical Sports Medicine",
  "Rehabilitation & Performance",
];

export const surgeryItems = [
  "Latarjet Procedure",
  "AC Joint Reconstruction",
  "SLAP Repair & Biceps Tenodesis",
  "Arthroscopic Rotator Cuff Repair",
  "Knee Realignment Osteotomy (HTO / DFO)",
  "Meniscus Repair",
  "Ankle Arthroscopy",
  "Elbow Arthroscopy",
  "Hip Arthroscopy",
  "Arthroscopic ACL Reconstruction",
  "Bankart Repair (Shoulder Dislocation)",
  "Patellar & Quadriceps Tendon Repair",
  "MPFL Reconstruction (Kneecap Dislocation)",
  "Cartilage Restoration",
  "Meniscus Transplant (Allograft)",
  "Multi-ligament Knee Reconstruction",
  "ACL Reconstruction with Synthetic Augmentation",
  "PCL Reconstruction",
  "Paediatric Sports Orthopaedics",
];

export const teamItems = [
  "Dr. Barath Suresh",
  "Dr. Akshay Dhanda",
  "Dr. Shekar Mudramaiah",
  "Dr. Prajna Poonacha M",
  "Dr. Sathya Vamsi Krishna",
  "Dr. Kavana Acharya",
  "Gopakumar",
];

const LOCATION_QUERY = encodeURIComponent("Excelcare Sports Medicine Institute (ESMI)");

export const LOCATION_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${LOCATION_QUERY}`;
export const LOCATION_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LOCATION_QUERY}`;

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
      { title: "Announcements & Collaborations", path: "/announcements" },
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
