// Portfolio Configuration - Easy to customize for different people
export const PERSONAL_INFO = {
  name: "Sachin Lal C P",
  title: "Head of Faculty & Soft Skills Trainer at Placementor Academy",
  email: "sachinlalcp@gmail.com",
  phone: "+919544149718",
  linkedin: "linkedin.com/in/sachinlalcp",
  instagram: "instagram.com/its_sachinlal",
  location: "Kerala, India",
  tagline: "Soft Skills Trainer · Personal Branding Mentor · Interview Skills Coach",
  profileImage: process.env.PUBLIC_URL + "/assets/images/sachin-portrait.webp",
  // Same photo with the background removed, layered in front of the hero's glass panel
  profileCutout: process.env.PUBLIC_URL + "/assets/images/sachin-portrait-cutout.webp",
  // PUBLIC_URL prefix is needed because the site is served from /personal-portfolio-sachin/ on GitHub Pages
  resumeFile: process.env.PUBLIC_URL + "/assets/resume/Sachin_2026.pdf"
};

// Placementor Academy's branch network; update both together when it grows.
export const BRANCH_COUNT = 7;
const BRANCH_COUNT_WORD = "seven";

export const PROFESSIONAL_SUMMARY = `Soft Skills Trainer and Personal Branding Mentor who turns students into confident, workplace-ready professionals. As Head of Faculty at Placementor Academy, leads training delivery and quality standards across ${BRANCH_COUNT_WORD} branches, coaching students in communication, interview preparation, resume writing, and LinkedIn personal branding. Brings 3+ years of frontline banking and finance experience and a background as Hospital Administration and HRM faculty, so his training is grounded in real workplace expectations, not just theory.`;

// Floating badges around the hero portrait
export const HERO_HIGHLIGHTS = [
  { icon: "Award", title: "Head of Faculty", subtitle: "Placementor Academy" },
  { icon: "Users", title: `${BRANCH_COUNT} Branches`, subtitle: "Training network" },
  { icon: "Mic", title: "Interview Coach", subtitle: "Resume & LinkedIn" }
];

export const WORK_EXPERIENCE = [
  {
    title: "Head of Faculty",
    company: "Placementor Academy",
    period: "Apr 2026 – Present",
    responsibilities: [
      "Lead the faculty team at Placementor Academy",
      `Deliver soft skills, office administration, and digital marketing training across ${BRANCH_COUNT_WORD} branches`,
      "Design and facilitate industry-oriented sessions on communication, personality development, and workplace readiness",
      "Teach office administration and digital marketing fundamentals",
      "Mentor students in resume writing, LinkedIn profile optimization, interview preparation, and career development",
      "Collaborate with academic teams across branches to maintain consistent training standards"
    ]
  },
  {
    title: "Faculty – Hospital Administration & Human Resource Management",
    company: "CamerinSpark (Indian Institute Of Upskill)",
    period: "2024 – Mar 2026",
    responsibilities: [
      "Develop and deliver curriculum for hospital administration and HR management courses",
      "Coordinate internship programs and placement drives with healthcare institutions",
      "Create and maintain industry-focused training materials and assessments",
      "Ensure academic quality standards and institutional compliance",
      "Provide student mentorship and career guidance"
    ]
  },
  {
    title: "Officer – Banking Operations",
    company: "ESAF Small Finance Bank",
    period: "2022 – 2024",
    responsibilities: [
      "Managed daily branch operations including account opening and transaction processing.",
      "Performed KYC verification and regulatory compliance checks.",
      "Handled loan documentation and customer onboarding processes.",
      "Managed cash operations and reporting activities.",
      "Improved operational efficiency and ensured accurate documentation.",
      "Delivered high-quality customer service and CRM support."
    ]
  },
  {
    title: "Junior Assistant",
    company: "Manappuram Finance Ltd",
    period: "2021 – 2022",
    responsibilities: [
      "Assisted in gold loan processing and documentation verification.",
      "Performed KYC compliance checks and transaction handling.",
      "Maintained accurate records and regulatory documentation.",
      "Resolved customer queries and ensured service excellence.",
      "Supported smooth branch operations and workflow management."
    ]
  }
];

export const EDUCATION = [
  {
    degree: "Master of Vocation (M.Voc) – Technology & Management Consulting",
    institution: "Cochin University of Science and Technology (CUSAT)",
    year: "2020",
    honors: "First Class Honors",
    achievements: [
      "Executive Member of University Union",
      "Volunteered as Mess Secretary",
      "Leadership in community organizing and student governance"
    ]
  },
  {
    degree: "Bachelor of Business Administration (BBA) - Finance",
    institution: "Government Arts and Science College, Mankada",
    year: "2018",
    honors: "First Class Honors",
    achievements: [
      "Strong foundational leadership development"
    ]
  }
];

export const SKILLS = [
  "Soft Skills Training",
  "Communication",
  "Interpersonal Skills",
  "Presentation Skills",
  "Personality Development",
  "Confidence Building",
  "Active Listening",
  "Interview Preparation",
  "Resume Writing",
  "Email & Business Communication",
  "Human Resource Management",
  "Hospital Administration", 
  "Curriculum Development",
  "Student Mentoring & Career Guidance",
  "Healthcare Information Systems (HIS)",
  "Digital Transformation",
  "Banking Operations & Compliance",
  "Training & Development",
  "Performance Management",
  "Process Improvement",
  "Strategic Planning",
  "Quality Assurance",
  "MS Office Suite",
  "CRM Systems",
  "Documentation Management"
];

export const ACHIEVEMENTS = [
  {
    title: "Student Development Impact",
    description: "Successfully placed 258+ students in healthcare roles through comprehensive training programs",
    icon: "Award",
    date: "2026"
  },
  {
    title: "Professional Certification",
    description: "Completed HR Management Assessment certification from LearnTube.ai",
    icon: "Certificate",
    date: "2024"
  },
  {
    title: "Leadership Excellence",
    description: "Executive Member of University Union at CUSAT, organized major campus events",
    icon: "Users",
    date: "2018-2020"
  },
  {
    title: "Industry Knowledge Sharing",
    description: "Regular LinkedIn contributor on healthcare operations and HR best practices",
    icon: "BookOpen",
    date: "Ongoing"
  }
];

export const FOCUS_AREAS = [
  {
    title: "Academic Program Development",
    description: "Creating comprehensive curriculum and training materials for healthcare education",
    icon: "GraduationCap"
  },
  {
    title: "Student Career Development",
    description: "Facilitating internships, placements, and professional growth opportunities",
    icon: "Users"
  },
  {
    title: "Healthcare Technology Integration",
    description: "Promoting digital tools and systems for modern healthcare administration",
    icon: "Laptop"
  },
  {
    title: "Quality Assurance",
    description: "Ensuring educational standards and continuous program improvement",
    icon: "TrendingUp"
  }
];

// 3D gallery tiles. A tile with `image` shows that photo; the rest are highlight tiles
// drawn from the resume. Add `image` (and `imagePosition`) to any tile to turn it into a photo.
export const GALLERY_ITEMS = [
  {
    id: "placement-drive",
    tag: "Placement Drive",
    title: "Mega Placement Drive",
    description: "Led the drive and interviewed students for their first roles.",
    image: process.env.PUBLIC_URL + "/assets/images/social/sachin-placement-drive.jpeg",
    imagePosition: "62% 45%",
    alt: "Sachin supervising students during a written test at the placement drive"
  },
  {
    id: "head-of-faculty",
    tag: "Placementor Academy",
    title: "Head of Faculty",
    description: `Promoted within three months to lead training quality across all ${BRANCH_COUNT_WORD} branches.`,
    icon: "Crown",
    hue: "indigo"
  },
  {
    id: "branch-network",
    tag: "Training Network",
    title: `${BRANCH_COUNT} Branches, One Standard`,
    description: `Soft skills, office administration and digital marketing training delivered across ${BRANCH_COUNT_WORD} branches.`,
    icon: "Building2",
    hue: "sky"
  },
  {
    id: "interview-coaching",
    tag: "Career Coaching",
    title: "Interview & Resume Coaching",
    description: "Mock interviews, ATS resume writing and LinkedIn optimisation that turn hesitant candidates into confident communicators.",
    icon: "Mic",
    hue: "violet"
  },
  {
    id: "healthcare-faculty",
    tag: "Camerin · Kochi",
    title: "Hospital Admin & HRM Faculty",
    description: "Taught hospital administration and HR, with hands-on Life HIS hospital information system training.",
    icon: "Stethoscope",
    hue: "emerald"
  },
  {
    id: "university-union",
    tag: "CUSAT",
    title: "University Union",
    description: "Executive Member of the University Union, organising major campus events.",
    icon: "Users",
    hue: "rose"
  }
];

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/sachinlalcp",
  instagram: "https://instagram.com/its_sachinlal",
  email: "mailto:sachinlalcp@gmail.com",
  phone: "tel:+919544149718"
};
