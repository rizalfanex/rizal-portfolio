import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Crosshair,
  ExternalLink,
  FileText,
  Fingerprint,
  GitBranch,
  GraduationCap,
  Lightbulb,
  type LucideIcon,
  Mail,
  MapPin,
  Menu,
  Sun,
  Wind,
  X,
} from "lucide-react";
import LiveScan from "./LiveScan";
import "./style.css";

const profilePhotoUrl = `${import.meta.env.BASE_URL}profile-photo.jpg`;

type Project = {
  id: string;
  title: string;
  label: string;
  period: string;
  oneLine: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  highlights: string[];
  icon: LucideIcon;
};

type TimelineItem = {
  year: string;
  title: string;
  organization: string;
  description: string;
};

type MediaItem = {
  title: string;
  source: string;
  date: string;
  url: string;
  summary: string;
  tag: string;
};

type PublicationType = "conference" | "journal" | "preprint";

type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: PublicationType;
  doi?: string;
  pdf?: string;
};

const SELF = "Mochamad Rizal Fauzan";

const profile = {
  name: "Mochamad Rizal Fauzan",
  title: "AI Researcher & Computer Vision Engineer",
  location: "Bandung, Indonesia · Taipei, Taiwan",
  email: "rizalfauzan2002@gmail.com",
  current: "MSc Electrical Engineering and Computer Science · NTUT",
  summary:
    "I build applied AI systems across computer vision, language models, IoT, and electrical engineering. My work connects research, software, embedded systems, and real-world deployment.",
  linkedin: "https://www.linkedin.com/in/rizalfauzan2002/",
  scholar: "https://scholar.google.com/citations?user=wfTpQXgAAAAJ&hl=en",
  orcid: "https://orcid.org/0009-0009-5291-5513",
  github: "https://github.com/rizalfanex",
};

const navItems = [
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#projects", label: "Projects" },
  { href: "#live-scan", label: "Live Demo" },
  { href: "#experience", label: "Experience" },
  { href: "#news", label: "News" },
];

const profileLinks = [
  { label: "Google Scholar", href: profile.scholar, icon: GraduationCap },
  { label: "ORCID", href: profile.orcid, icon: Fingerprint },
  { label: "LinkedIn", href: profile.linkedin, icon: BriefcaseBusiness },
  { label: "GitHub", href: profile.github, icon: GitBranch },
];

const researchFocus = [
  {
    title: "AI systems that connect research and implementation",
    body: "LLM-based assistants, document retrieval, backend processing, user interfaces, and applied AI workflows.",
  },
  {
    title: "Computer vision beyond static experiments",
    body: "Thermal and RGB detection, image restoration, robustness audits, and field-deployed AIoT monitoring with real-time alerts.",
  },
  {
    title: "Electrical engineering foundation",
    body: "Embedded systems, sensors, microcontrollers, IoT, power electronics, and control systems.",
  },
];

// Sources: OpenAlex author records for Mochamad Rizal Fauzan (NTUT and UPI profiles)
// and Garuda (Kemdiktisaintek) for the Edsence paper and the HEPIX DOI.
const publications: Publication[] = [
  {
    title: "YOLO-RAD: An Enhanced Thermal-Based Animal Detection Approach for Roadkill Prevention",
    authors: ["Irgi Surya", SELF, "Yo-Ping Huang"],
    venue: "2026 IEEE International Conference on Systems, Man, and Cybernetics (SMC)",
    year: 2026,
    type: "conference",
    doi: "10.1109/smc63593.2026.11788294",
  },
  {
    title: "An Intelligent Repellent System Using Virtual Fence for Surveillance of Human-Wildlife Conflict in Orchards",
    authors: ["Irgi Surya", SELF, "Yo-Ping Huang"],
    venue: "2026 15th Asian Control Conference (ASCC), IEEE",
    year: 2026,
    type: "conference",
    doi: "10.1109/ascc70886.2026.11702314",
  },
  {
    title: "Separating Protocol Effects from Spatio-Temporal Evidence in Person Re-Identification Re-Ranking",
    authors: [SELF, "Doan Pham Thao Nhu", "Jeslin Konthoujam", "Purit Hongjirakul", "Lakshay Chawla"],
    venue: "arXiv preprint",
    year: 2026,
    type: "preprint",
    doi: "10.48550/arxiv.2611.30142",
    pdf: "https://arxiv.org/pdf/2611.30142",
  },
  {
    title: "Halal-NeSyNet: Clause-Scoped Neuro-Symbolic Cross-Attention for Automated Food Ingredient Auditing and Risk-Aware Halal Logistics Triage",
    authors: [SELF, "Nai'la Nursyifa", "Irgi Surya"],
    venue: "arXiv preprint",
    year: 2026,
    type: "preprint",
    doi: "10.48550/arxiv.2611.01612",
    pdf: "https://arxiv.org/pdf/2611.01612",
  },
  {
    title: "How Murky Before a VLM Knows It Cannot See? Accuracy, Confidence and Abstention on a Physical Visibility Axis",
    authors: [SELF, "Irgi Surya"],
    venue: "arXiv preprint",
    year: 2026,
    type: "preprint",
    doi: "10.48550/arxiv.2610.22981",
    pdf: "https://arxiv.org/pdf/2610.22981",
  },
  {
    title: "Physics-Shaped, Not Physical: Auditing Physics-Guided Underwater Image Restoration",
    authors: [SELF, "Irgi Surya"],
    venue: "arXiv preprint",
    year: 2026,
    type: "preprint",
    doi: "10.48550/arxiv.2610.19763",
    pdf: "https://arxiv.org/pdf/2610.19763",
  },
  {
    title: "Unsupervised Anomaly Detection for Water Pump Fault Identification Under Extreme Class Imbalance",
    authors: [SELF, "Ghayrie Habsy Alghifary", "Muhamad Husen"],
    venue: "Journal of Information System Exploration and Research",
    year: 2026,
    type: "journal",
    doi: "10.52465/joiser.v4i4.114",
  },
  {
    title: "LDIAAD: A Lightweight Domain-Invariant Acoustic Anomaly Detector for Industrial Machine Condition Monitoring Under Operating Condition Shifts",
    authors: [SELF],
    venue: "Journal of Computer Science Information Technology and Telecommunication Engineering",
    year: 2026,
    type: "journal",
    pdf: "https://jurnal.umsu.ac.id/index.php/jcositte/article/download/31674/16176",
  },
  {
    title: "PhysGuideNet: A Physics-Guided Deep Network for Underwater Image Restoration with Task-Preserving Loss",
    authors: [SELF, "Irgi Surya", "Jaja Kustija", "Resa Pramudita", "Rufaidah Kamilia Ahsani"],
    venue: "Inform: Jurnal Ilmiah Bidang Teknologi Informasi dan Komunikasi",
    year: 2026,
    type: "journal",
    doi: "10.25139/inform.v11i2.11890",
  },
  {
    title: "SiloSense: An IoT-Based Corn Grain Silo Level Monitoring System Using HC-SR04",
    authors: ["Annisa Nur Azmi", "Farhan Garindesta", "Muhamad Iqbal Firdaus", SELF],
    venue: "Jurnal Informatika dan Teknik Elektro Terapan",
    year: 2026,
    type: "journal",
    doi: "10.23960/jitet.v14i3.9878",
  },
  {
    title: "Artifact-Guided Logit Fusion of Fine-tuned CNN and ViT Branches for AI-Generated Image Detection: Implications for AI Literacy in Informatics Education",
    authors: [SELF, "Yusuf Athallah Adriyansyah", "Feri Adriyanto"],
    venue: "IJIE (Indonesian Journal of Informatics Education)",
    year: 2026,
    type: "journal",
    doi: "10.20961/ijie.v10i1.126345",
  },
  {
    title: "Accuracy–Efficiency Trade-off Analysis of CNN Backbones for Multi-Class Waste Classification",
    authors: [SELF, "Irgi Surya", "Resa Pramudita"],
    venue: "Jurnal Sains Nalar dan Aplikasi Teknologi Informasi",
    year: 2026,
    type: "journal",
    doi: "10.20885/snati.v5.i2.48169",
  },
  {
    title: "Student Behavior Detection Using YOLOv10 for Classroom Engagement Analysis",
    authors: ["Resa Pramudita", SELF, "Ilyasa Nafan Faza", "Jaja Kustija", "Ibnu Hartopo", "Muhammad Adli Rizqulloh"],
    venue: "Jurnal Nasional Teknik Elektro dan Teknologi Informasi (JNTETI)",
    year: 2026,
    type: "journal",
    doi: "10.22146/jnteti.v15i2.24611",
  },
  {
    title: "Hyperparameter Sensitivity of Vanilla Knowledge Distillation for Compact CNNs on CIFAR-100",
    authors: [SELF, "Raden Muhammad Rafi Rachman", "Shifa Rangga Saputra", "Daffa Irsyad Nugraha"],
    venue: "Journal of Computer Networks, Architecture and High Performance Computing",
    year: 2026,
    type: "journal",
    doi: "10.47709/cnahpc.v8i2.8239",
  },
  {
    title: "Rethinking Efficiency: A Comparative Study of Lightweight CNN Architectures for Image Classification",
    authors: [SELF, "Naufal Nadhif Rabbani Iskandar", "Rafi Zahran Fauzi"],
    venue: "Journal of Intelligent Systems Technology and Informatics",
    year: 2026,
    type: "journal",
    doi: "10.64878/jistics.v2i1.167",
  },
  {
    title: "Optimization of IoT-Based Monitoring System for Automatic Power Factor Correction Using PZEM-004T Sensor",
    authors: ["Maman Somantri", SELF, "Irgi Surya"],
    venue: "Indonesian Journal of Electrical Engineering and Computer Science",
    year: 2025,
    type: "journal",
    doi: "10.11591/ijeecs.v39.i2.pp860-873",
  },
  {
    title: "Workshop on IoT EDUTrainee Utilization to Enhance Competency of Vocational School Teachers in IoT Implementation",
    authors: ["Resa Pramudita", "Maman Somantri", SELF, "Muhammad Adli Rizqulloh"],
    venue: "REKA ELKOMIKA: Jurnal Pengabdian kepada Masyarakat",
    year: 2025,
    type: "journal",
    pdf: "https://ejurnal.itenas.ac.id/index.php/rekaelkomika_pkm/article/download/12463/3838",
  },
  {
    title: "Design and Evaluation of an Augmented Reality Application for Learning Workshop Tool Recognition",
    authors: ["Resa Pramudita", "Dedi Rohendi", "Roer Eka Pawinanto", "Muhammad Adli Rizqulloh", SELF, "Dedy Suryadi", "Iwa Kuntadi"],
    venue: "Jurnal Pendidikan Multimedia (Edsence)",
    year: 2024,
    type: "journal",
    doi: "10.17509/edsence.v6i2.74815",
  },
  {
    title: "Air Filtration System Utilizing Biomimetic Technology and IoT for Air Quality Improvement",
    authors: [SELF, "Silmi Ath Thahirah Al Azhima", "Resa Pramudita", "Dadang Lukman Hakim", "Hanifah Indah Rahmawati", "Mutiara Nabila Azmi", "Rafi Rahman Fauzi", "Maman Somantri", "Sri Rahayu"],
    venue: "Ultima Computing: Jurnal Sistem Komputer",
    year: 2024,
    type: "journal",
    doi: "10.31937/sk.v16i2.3871",
  },
  {
    title: "One-Phase Smart Switch Using OpenCV Hand Gesture Recognition",
    authors: [SELF, "Saiqa Fatur Khairi", "Neneng Puspita Kaniarudi", "Silmi Ath Thahirah Al Azhima", "Nurul Fahmi Arief Hakim", "Iwan Kustiawan", "Mariya Al Qibtya", "Siscka Elvyanti"],
    venue: "Ultima Computing: Jurnal Sistem Komputer",
    year: 2024,
    type: "journal",
    doi: "10.31937/sk.v16i1.3633",
  },
  {
    title: "Rancang Bangun Sistem Kipas Angin Daur Ulang 12 Volt Berbasis Sensor Suhu dan PIR",
    authors: [SELF, "Muhammad Saseno", "Raden Muhammad Rafi Rachman", "Ryan Nurhidayat", "Pingky Setiawati"],
    venue: "Jurnal Intelek dan Cendikiawan Nusantara",
    year: 2024,
    type: "journal",
    pdf: "https://jicnusantara.com/index.php/jicn/article/download/344/413",
  },
];

const publicationTypeLabel: Record<PublicationType, string> = {
  conference: "Conference",
  journal: "Journal",
  preprint: "Preprint",
};

const countByType = (type: PublicationType) =>
  publications.filter((publication) => publication.type === type).length;

const metrics: [string, string][] = [
  [String(publications.length), "Publications & preprints"],
  [String(countByType("conference")), "IEEE conference papers"],
  ["4.0", "Current MSc GPA"],
  ["#1", "Best Graduate, FPTI UPI"],
];

const projects: Project[] = [
  {
    id: "wildlife-aiot",
    title: "AIoT-Based Wildlife Detection and Deterrence System",
    label: "Computer Vision · AIoT · Field Deployment",
    period: "Jan 2026 — Present",
    icon: Crosshair,
    oneLine:
      "An AI-based monitoring system for detecting monkeys and triggering automated deterrence in tourism areas.",
    problem:
      "Tourism and forest recreation areas require real-time wildlife intrusion monitoring without relying only on manual supervision.",
    solution:
      "Designed an AIoT workflow that detects monkeys entering a defined area, activates sound deterrents, and sends alerts to field operators.",
    impact:
      "Deployed and tested at Wuling Farm and Alishan National Forest Recreation Area to support real-time monitoring.",
    stack: ["Computer Vision", "AIoT", "Sensor Workflow", "Field Monitoring"],
    highlights: [
      "Real-world outdoor deployment",
      "Automated sound deterrent response",
      "Operator alert workflow",
    ],
  },
  {
    id: "campus-automation",
    title: "Automated Lighting Control System for Campus Buildings",
    label: "IoT · Sensor Systems · Energy Efficiency",
    period: "Jul 2024 — Mar 2025",
    icon: Lightbulb,
    oneLine:
      "A large-scale sensor-based automation system for intelligent lighting control across campus buildings.",
    problem:
      "Campus buildings needed a more efficient lighting control system to reduce unnecessary energy usage.",
    solution:
      "Contributed to control logic that activates lighting only when human presence is detected under low-light conditions.",
    impact:
      "Supported deployment across 7 campus buildings with more than 2,100 installed units.",
    stack: ["IoT", "Sensors", "Control Logic", "Energy Systems"],
    highlights: [
      "2,100+ installed units",
      "7 campus buildings",
      "Human-presence and low-light logic",
    ],
  },
  {
    id: "hepix",
    title: "HEPIX Smart Air Filtration System",
    label: "IoT · Indoor Air Quality · Funded Innovation",
    period: "2023 — 2024",
    icon: Wind,
    oneLine:
      "A biomimetic IoT air-filtration system for reducing indoor pollutants with automated control and Google Assistant integration.",
    problem:
      "Urban indoor spaces need practical, measurable, and low-friction air quality improvements.",
    solution:
      "Contributed programming and component integration for an IoT-based filtration system with automated controls and voice interaction.",
    impact:
      "Received PKM funding and public media coverage; reported around 55% pollutant reduction in field testing.",
    stack: ["IoT", "Air Quality Sensors", "Google Assistant", "Embedded Control"],
    highlights: [
      "PKM-funded innovation",
      "55% reported pollutant reduction",
      "Covered by UPI and FPTI media",
    ],
  },
  {
    id: "power-factor",
    title: "IoT-Based Power Factor Monitoring and Optimization System",
    label: "IoT · Energy Monitoring · Publication",
    period: "Jan 2024 — Mar 2024",
    icon: Activity,
    oneLine:
      "A real-time electrical monitoring system for power factor tracking and optimization using IoT.",
    problem:
      "Electrical systems need real-time power factor visibility to support efficient energy management.",
    solution:
      "Developed an IoT-based system using PZEM-004T sensor for electrical parameter monitoring and optimization.",
    impact:
      "Resulted in a publication in a Q4-indexed international journal.",
    stack: ["IoT", "PZEM-004T", "Power Factor", "Electrical Monitoring"],
    highlights: [
      "Real-time parameter tracking",
      "Power quality monitoring",
      "Publication-oriented project",
    ],
  },
  {
    id: "solar-power",
    title: "Portable Solar Power System 150W",
    label: "Renewable Energy · Hardware Architecture",
    period: "Jun 2024 — Aug 2024",
    icon: Sun,
    oneLine:
      "A portable off-grid solar power system for practical learning and small-scale energy applications.",
    problem:
      "Educational and field environments need compact, portable, and reliable off-grid power sources.",
    solution:
      "Designed system architecture covering solar panel, battery storage, inverter, and load management.",
    impact:
      "Presented through community deployment and public outreach on zero-carbon off-grid electricity.",
    stack: ["Solar Energy", "Battery Storage", "Inverter", "Load Management"],
    highlights: [
      "150W portable architecture",
      "Off-grid use case",
      "Covered by UPI news",
    ],
  },
];

const timeline: TimelineItem[] = [
  {
    year: "2026",
    title: "AI/LLM Research Project",
    organization: "Weltall Technology Corporation",
    description:
      "Developing an internal LLM-based knowledge assistant with document retrieval, backend processing, and local web interface.",
  },
  {
    year: "2025",
    title: "MSc EECS",
    organization: "National Taipei University of Technology",
    description:
      "Current GPA 4.0/4.0 with coursework in AI, deep learning, machine learning, computer vision, and NLP.",
  },
  {
    year: "2025",
    title: "Best Graduate, FPTI UPI",
    organization: "Indonesia University of Education",
    description:
      "Recognized as the best graduate of FPTI UPI for graduation period II with GPA 3.96/4.0.",
  },
  {
    year: "2024",
    title: "AI Innovation Presenter",
    organization: "RAVTE International Student Workshop · RMUTT Thailand",
    description:
      "Represented UPI in an international workshop on AI technologies and innovations with participants from nine countries.",
  },
  {
    year: "2024",
    title: "Large-Scale IoT Automation",
    organization: "Campus Building Automation",
    description:
      "Supported deployment of sensor-based lighting automation across 7 buildings with more than 2,100 installed units.",
  },
];

const skills: [string, string[]][] = [
  [
    "AI / ML",
    [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "LLMs",
      "NLP",
    ],
  ],
  [
    "Engineering",
    [
      "Embedded Systems",
      "IoT",
      "Microcontrollers",
      "Sensors",
      "Power Electronics",
      "Control Systems",
    ],
  ],
  [
    "Programming",
    ["Python", "C/C++", "MATLAB", "JavaScript", "HTML/CSS", "React"],
  ],
  [
    "Execution",
    [
      "Hardware-Software Integration",
      "Testing",
      "Documentation",
      "UI Development",
      "Research Writing",
    ],
  ],
];

const recognition = [
  "Best Graduate, FPTI UPI Graduation Period II, GPA 3.96/4.0, 2025",
  "Top 10 National Finalist, Digital Poster Competition PIMNAS 37, 2024",
  "Funding Recipient, National Student Creativity Program, 2023 and 2024",
  "IEEE EDS STEM Workshop Instructor",
  "Featured in IEEE EDS Newsletter, April 2024",
  "Industrial Automation Junior Technician, BNSP",
  "Elements of AI, University of Helsinki",
];

const mediaCoverage: MediaItem[] = [
  {
    title: "Best Graduate of FPTI UPI Graduation Period II with GPA 3.96",
    source: "FPTI UPI",
    date: "20 Jun 2025",
    tag: "Best Graduate",
    url: "https://fpti.upi.edu/post-detail/1269-mochamad-rizal-fauzan-wisudawan-terbaik-gelombang-ii-fpti-upi-dengan-ipk-396-inspirasi-dari-disiplin-dan-rasa-ingin-tahu",
    summary:
      "Faculty profile recognizing academic excellence, research activity, IoT innovation, publications, HKI, PKM achievements, and international presentation experience.",
  },
  {
    title: "PLTS Off-Grid as Zero-Carbon Electricity for Community Education",
    source: "Kabar UPI",
    date: "15 Aug 2024",
    tag: "Solar · IoT",
    url: "https://berita.upi.edu/pengenalan-perangkat-plts-off-grid-sebagai-energi-listrik-zero-karbon-pada-pkm-mandiri-universitas-pendidikan-indonesia-di-kelurahan-cibadak-kecamatan-astana-anyar-kota-bandung/",
    summary:
      "Named as student coordinator for off-grid solar, inverter, and IoT automation outreach in Bandung.",
  },
  {
    title: "HEPIX Smart Air Filtration for Indoor Pollution Reduction",
    source: "Kabar UPI",
    date: "01 Aug 2024",
    tag: "IoT · Air Quality",
    url: "https://berita.upi.edu/mahasiswa-universitas-pendidikan-indonesia-berhasil-buat-hepix-untuk-reduksi-polusi-udara-indoor/",
    summary:
      "Covered as programming and component specialist for a PKM-funded IoT air-filtration innovation.",
  },
  {
    title:
      "RAVTE International Student Workshop: Exploring AI Technologies and Innovations",
    source: "FPTI UPI",
    date: "06 Dec 2024",
    tag: "AI · International",
    url: "https://fpti.upi.edu/post-detail/1154-empat-tim-menjadi-presenter-dalam-kegiatan-ravte-international-student-workshop-exploring-ai-technologies-and-innovations-yang-diselenggarakan-secara-hybrid-di-kampus-rmutt-thailand",
    summary:
      "UPI teams presented AI-related work in a hybrid workshop hosted by RMUTT Thailand with participants from nine countries.",
  },
  {
    title: "Inverter and AC Smart Home Powered by Solar Panel Electricity",
    source: "Kabar UPI",
    date: "15 Nov 2023",
    tag: "Solar · Embedded",
    url: "https://berita.upi.edu/prof-dr-tuti-suartini-m-pd-bersama-tim-mahasiswa-memperkenalkan-perangkat-inverter-dan-ac-smart-home-yang-menggunakan-sumber-energi-listrik-berbasis-panel-surya/",
    summary:
      "Recognized as student coordinator with IoT capability in a solar-powered inverter and smart-home outreach project.",
  },
  {
    title: "Energy Saving Practice, Capacitor Bank Training, and Grounding Safety",
    source: "FPTI UPI",
    date: "21 Aug 2024",
    tag: "Electrical · Community",
    url: "https://fpti.upi.edu/post-detail/1074-pengabdian-kepada-masyarakat-di-desa-cipada-cikalongwetan-kabupaten-bandung-barat-implementasi-praktik-hemat-energi-pelatihan-kapasitor-bank-dan-sistem-pengaman-grounding",
    summary:
      "Community engineering program focused on energy efficiency, capacitor bank practice, and electrical safety.",
  },
  {
    title: "HEPIX for Indoor Air Pollution Control",
    source: "FPTI UPI",
    date: "01 Aug 2024",
    tag: "IoT · Innovation",
    url: "https://fpti.upi.edu/post-detail/1069-mahasiswa-upi-mengembangkan-hepix-untuk-pengendalian-polusi-udara-dalam-ruangan",
    summary:
      "Faculty coverage highlighting HEPIX, Google Assistant control, and reported indoor pollutant reduction.",
  },
  {
    title: "Virtual Reality-Based Electromagnetic Field Learning at SMAN 6 Cirebon",
    source: "SMAN 6 Cirebon",
    date: "23 Jan 2024",
    tag: "VR · Education",
    url: "https://smanegeri6cirebon.sch.id/berita/dosen-teknik-elektro-upi-bandung-bersama-puluhan-mahasiswa-implementasi-vr-di-sman-6-cirebon",
    summary:
      "Public school implementation of VR-based learning for electromagnetic field education.",
  },
  {
    title: "PKM Funding for IoT-Based Healthy Breathing Innovation",
    source: "FPTI UPI",
    date: "03 Jul 2023",
    tag: "PKM · Funding",
    url: "https://fpti.upi.edu/post-detail/880-3-proposal-pkm-mahasiswa-prodi-pendidikan-teknik-bangunan-fptk-upi-lolos-pendanaan-pkm-8-bidang-tahun-2023",
    summary:
      "Funding announcement for the IoT-based air-quality innovation team involving Mochamad Rizal Fauzan.",
  },
];

type FilterValue = "all" | PublicationType;

const publicationFilters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "conference", label: "Conference" },
  { value: "journal", label: "Journal" },
  { value: "preprint", label: "Preprint" },
];

function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
}) {
  return (
    <div className="section-header">
      <p className="section-index">
        <span>{index}</span>
        {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-lede">{description}</p> : null}
    </div>
  );
}

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <p className="pub-authors">
      {authors.map((author, index) => (
        <span key={`${author}-${index}`}>
          {author === SELF ? <strong>{author}</strong> : author}
          {index < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

function Publications() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visible = useMemo(
    () =>
      publications.filter((publication) => filter === "all" || publication.type === filter),
    [filter]
  );

  const years = useMemo(
    () => Array.from(new Set(visible.map((publication) => publication.year))).sort((a, b) => b - a),
    [visible]
  );

  return (
    <section id="publications" className="section" aria-labelledby="publications-title">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Publications"
          id="publications-title"
          title="Papers, proceedings, and preprints."
          description="Computer vision, efficient deep learning, anomaly detection, and IoT systems. My name is shown in bold."
        />

        <div className="pub-toolbar">
          <div className="chip-list" role="group" aria-label="Filter publications by type">
            {publicationFilters.map((option) => {
              const count =
                option.value === "all" ? publications.length : countByType(option.value);
              return (
                <button
                  type="button"
                  key={option.value}
                  className="chip"
                  aria-pressed={filter === option.value}
                  onClick={() => setFilter(option.value)}
                >
                  {option.label}
                  <span className="chip-count">{count}</span>
                </button>
              );
            })}
          </div>
          <a className="text-link" href={profile.scholar} target="_blank" rel="me noreferrer">
            Full list on Google Scholar
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} publications
        </p>

        {years.map((year) => (
          <div className="pub-year" key={year}>
            <h3 className="pub-year-label">{year}</h3>
            <ol className="pub-list">
              {visible
                .filter((publication) => publication.year === year)
                .map((publication) => {
                  const primaryUrl = publication.doi
                    ? `https://doi.org/${publication.doi}`
                    : publication.pdf;
                  return (
                    <li className="pub-item" key={publication.title}>
                      <span className={`pub-type pub-type-${publication.type}`}>
                        {publicationTypeLabel[publication.type]}
                      </span>
                      <div className="pub-body">
                        <h4 className="pub-title">
                          {primaryUrl ? (
                            <a href={primaryUrl} target="_blank" rel="noreferrer">
                              {publication.title}
                            </a>
                          ) : (
                            publication.title
                          )}
                        </h4>
                        <AuthorList authors={publication.authors} />
                        <p className="pub-venue">
                          <em>{publication.venue}</em>, {publication.year}
                        </p>
                        <div className="pub-links">
                          {publication.doi ? (
                            <a
                              href={`https://doi.org/${publication.doi}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              DOI: {publication.doi}
                            </a>
                          ) : null}
                          {publication.pdf ? (
                            <a href={publication.pdf} target="_blank" rel="noreferrer">
                              <FileText size={14} aria-hidden="true" />
                              PDF
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeProjectId) ?? projects[0],
    [activeProjectId]
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Mochamad Rizal Fauzan, back to top">
            <span className="brand-mark" aria-hidden="true">
              MRF
            </span>
            <span className="brand-name">Mochamad Rizal Fauzan</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button button-primary button-small nav-contact" href="#contact">
            <Mail size={16} aria-hidden="true" />
            Contact
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="mobile-menu-top">
              <span className="brand-name">Mochamad Rizal Fauzan</span>
              <button
                type="button"
                className="nav-toggle"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation">
              {[...navItems, { href: "#contact", label: "Contact" }].map((item, index) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  <span className="mobile-index">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-name">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="kicker">{profile.title}</p>
              <h1 id="hero-name">{profile.name}</h1>
              <p className="hero-affiliation">
                MSc candidate in Electrical Engineering and Computer Science,{" "}
                <strong>National Taipei University of Technology</strong>. Best Graduate of FPTI,{" "}
                <strong>Universitas Pendidikan Indonesia</strong>.
              </p>
              <p className="hero-summary">{profile.summary}</p>

              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                Open to AI research, computer vision, and research engineering roles
              </p>

              <div className="hero-actions">
                <a href="#publications" className="button button-primary">
                  <BookOpen size={18} aria-hidden="true" />
                  Read publications
                </a>
                <a href="#live-scan" className="button button-secondary">
                  <Crosshair size={18} aria-hidden="true" />
                  Try the live demo
                </a>
              </div>

              <ul className="profile-links" aria-label="Research and professional profiles">
                {profileLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="me noreferrer">
                        <Icon size={18} aria-hidden="true" />
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <figure className="hero-portrait">
              <img
                src={profilePhotoUrl}
                alt="Portrait of Mochamad Rizal Fauzan"
                width={720}
                height={900}
                fetchPriority="high"
              />
              <figcaption>
                <span>{profile.current}</span>
                <span className="portrait-location">
                  <MapPin size={15} aria-hidden="true" />
                  {profile.location}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="container">
            <dl className="facts">
              {metrics.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="research" className="section" aria-labelledby="research-title">
          <div className="container">
            <SectionHeader
              index="01"
              eyebrow="Research focus"
              id="research-title"
              title="Applied AI with real engineering depth."
              description="My research sits where models meet hardware and the field: perception systems that have to run, be measured, and hold up outside the lab."
            />
            <ol className="focus-grid">
              {researchFocus.map((item, index) => (
                <li key={item.title}>
                  <span className="focus-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Publications />

        <section id="projects" className="section section-tinted" aria-labelledby="projects-title">
          <div className="container">
            <SectionHeader
              index="03"
              eyebrow="Selected projects"
              id="projects-title"
              title="Systems built, tested, and taken into real settings."
              description="Pick a project to see the problem, the approach, and what came out of it."
            />

            <div className="case-layout">
              <div className="project-list" role="group" aria-label="Projects">
                {projects.map((project) => {
                  const Icon = project.icon;
                  const selected = activeProject.id === project.id;
                  return (
                    <button
                      type="button"
                      key={project.id}
                      className="project-selector"
                      onClick={() => setActiveProjectId(project.id)}
                      aria-pressed={selected}
                      aria-controls="project-detail"
                    >
                      <span className="project-selector-label">
                        <Icon size={15} aria-hidden="true" />
                        {project.label}
                      </span>
                      <strong>{project.title}</strong>
                    </button>
                  );
                })}
              </div>

              <article id="project-detail" className="case-panel" aria-live="polite">
                <p className="case-meta">
                  <span>{activeProject.period}</span>
                  <span>{activeProject.label}</span>
                </p>
                <h3>{activeProject.title}</h3>
                <p className="case-intro">{activeProject.oneLine}</p>

                <dl className="case-blocks">
                  <div>
                    <dt>Problem</dt>
                    <dd>{activeProject.problem}</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>{activeProject.solution}</dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>{activeProject.impact}</dd>
                  </div>
                </dl>

                <ul className="tag-list" aria-label="Highlights">
                  {activeProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="case-stack">
                  <span>Stack:</span> {activeProject.stack.join(" · ")}
                </p>
              </article>
            </div>
          </div>
        </section>

        <LiveScan />

        <section id="experience" className="section" aria-labelledby="experience-title">
          <div className="container two-col">
            <div>
              <SectionHeader
                index="05"
                eyebrow="Experience & education"
                id="experience-title"
                title="Trajectory."
              />
              <ol className="timeline">
                {timeline.map((item) => (
                  <li key={`${item.year}-${item.title}`}>
                    <span className="timeline-year">{item.year}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p className="timeline-org">{item.organization}</p>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="side-panel" aria-labelledby="recognition-title">
              <h3 id="recognition-title">Awards & certifications</h3>
              <ul className="plain-list">
                {recognition.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 className="side-panel-next">Skills</h3>
              <dl className="skill-list">
                {skills.map(([group, items]) => (
                  <div key={group}>
                    <dt>{group}</dt>
                    <dd>{items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section id="news" className="section section-tinted" aria-labelledby="news-title">
          <div className="container">
            <SectionHeader
              index="06"
              eyebrow="In the news"
              id="news-title"
              title="Independent coverage of the work."
              description="University and school publications reporting on projects, funding, outreach, and international activity."
            />
            <ul className="news-list">
              {mediaCoverage.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <span className="news-meta">
                      <span>{item.source}</span>
                      <span>{item.date}</span>
                    </span>
                    <span className="news-title">{item.title}</span>
                    <span className="news-summary">{item.summary}</span>
                    <span className="news-tag">{item.tag}</span>
                    <ExternalLink className="news-icon" size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div>
              <p className="section-index section-index-inverse">
                <span>07</span>Contact
              </p>
              <h2 id="contact-title">Open to research collaboration and engineering roles.</h2>
              <p>
                Research collaboration, internships, and technical roles in applied AI, LLM systems,
                computer vision, IoT, and hardware-software integration.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                {profile.email}
              </a>
              <a
                className="button button-outline-light"
                href={profile.linkedin}
                target="_blank"
                rel="me noreferrer"
              >
                <BriefcaseBusiness size={18} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Mochamad Rizal Fauzan</span>
          <span>AI Research · Computer Vision · Electrical Engineering</span>
        </div>
      </footer>
    </>
  );
}

export default App;
