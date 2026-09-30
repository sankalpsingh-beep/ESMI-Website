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
  "Synthetic Graft ACL Reconstruction (Jewel ACL & Similar)",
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
  "Dr. Gopakumar",
];

export const navigationItems = [
  {
    label: "Home",
    sectionId: "home",
  },
  {
    label: "About Institute",
    sectionId: "about",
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
    label: "Team",
    sectionId: "team",
    dropdownId: "team",
    children: teamItems,
  },
  {
    label: "Testimonial",
    sectionId: "testimonials",
  },
  {
    label: "Location",
    sectionId: "location",
  },
  {
    label: "Contact Us",
    sectionId: "contact",
  },
];