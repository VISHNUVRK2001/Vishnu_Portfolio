import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  ChevronRight, 
  Menu, 
  X, 
  Send,
  Terminal,
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  Award,
  Cpu,
  Briefcase,
  Code2,
  MapPin,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Maximize2,
  FileText,
  Layers,
  Brain,
  Database,
  Cloud,
  Eye,
  Calendar,
  BookOpen,
  Download,
  AlertCircle,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// ==========================================
// DATA STRUCTURES
// ==========================================

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

// 1. Official Patent Details
const PATENT_DETAILS = {
  title: 'Cardio Vision – AI-Powered Angiogram Analysis for Arterial Blockage Detection',
  appNo: '202541023204 A',
  publishedDate: '21/03/2025',
  jurisdiction: 'The Patent Office, Government of India',
  status: 'Published in Patent Office Journal (Section 11A, The Patents Act)',
  role: 'Co-Inventor',
  pdfUrl: '/files/patent_journal.pdf',
  originalFilename: 'Patent Journal Published.pdf',
  summary: 'Deep learning medical diagnostics system that automates coronary angiogram interpretation to detect, localize, and classify arterial blockages and stenosis severity with clinical precision.',
  keyInnovations: [
    { title: 'Automated Stenosis Quantification', desc: 'Real-time assessment of arterial blockage severity with automated bounding box localization.' },
    { title: 'Vessel Tree Segmentation', desc: 'Segmentation of complex coronary vascular branches minimizing angiographic contrast artifacts.' },
    { title: 'Clinical Consistency', desc: 'Diagnostic accuracy comparable to experienced radiologists, expediting emergency cardiovascular triage.' }
  ]
};

// 2. Research Paper & Conference Presentation Details
const RESEARCH_DETAILS = {
  paperTitle: 'CardioVision – AI-Powered Angiogram Analysis for Arterial Blockage Detection',
  conferenceName: "First National Conference on Innovations in Cyber Security and Information Engineering (ICSIE'25)",
  organizer: 'Karpagam Academy of Higher Education, Coimbatore, Tamil Nadu, India',
  presentationDate: '21 March 2025',
  isbn: '978-93-49019-74-4',
  paperPdfUrl: '/files/cardiovision_research_paper.pdf',
  certificateImgUrl: '/files/certificate.png',
  authors: [
    'Vishnu Radhakrishnan',
    'Vineetha Varghese',
    'Vijayalakshmi',
    'Ahamed Ismail',
    'Aishwarya'
  ],
  institution: 'Department of Computer Science and Engineering, Rathinam Technical Campus, Coimbatore, India',
  architecture: {
    model: 'Vision Transformer (ViT) Architecture',
    specs: '224x224 RGB Input • 16x16 Patch Size • 12 Transformer Layers • 12 Attention Heads • 768 Hidden Dimension',
    pipeline: 'Preprocessing (Resize/Normalize) → ViT Patch Embedding → Feature Extraction → Blockage Severity Classification → Hospital Recommendation',
    frontend: 'Interactive UI with drag-and-drop angiogram upload, real-time feedback, and location-based hospital mapping',
    backend: 'Flask REST API with PyTorch inference endpoints, secure file validation, and clinical logging'
  }
};

// 3. Projects Catalog
const PROJECTS = [
  {
    id: 'cardiovision',
    number: '01',
    title: 'CardioVision.AI',
    category: 'AI & Computer Vision',
    timeline: 'Live Production',
    problem: 'Detecting subtle angiogram blockages in MRI and fluoroscopic scans for early diagnosis is prone to human oversight.',
    solution: 'AI-based diagnostic engine utilizing Vision Transformers (ViT) and deep learning to detect, segment, and classify arterial blockage severity with clinical precision.',
    process: 'Fine-tuned ViT (16x16 patch size, 12 layers, 12 attention heads), Flask REST API for real-time inference, and location-based medical recommendation system.',
    tech: ['Python', 'Vision Transformer (ViT)', 'PyTorch', 'Flask', 'OpenCV', 'Bootstrap', 'JavaScript'],
    logo: 'CV',
    logoBg: '#82a43a',
    role: 'Founder & Lead Developer',
    patentLinked: true,
    researchLinked: true,
    highlight: true,
    liveUrl: 'https://cardiovisionai.onrender.com',
  },
  {
    id: 'pawmart',
    number: '02',
    title: 'Pawmart',
    category: 'Full Stack Systems',
    timeline: 'Live Production',
    problem: 'Modern pet owners require instant, real-time inventory tracking with zero checkout friction and high scalability.',
    solution: 'High-performance e-commerce engine for pet supplies featuring dynamic inventory management, Stripe payment processing, and ultra-fast UI rendering.',
    process: 'Developed using React and Node.js with secure Stripe checkout workflows, MongoDB data modeling, and responsive modern styling.',
    tech: ['React', 'Node.js', 'Stripe', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    logo: 'PM',
    logoBg: '#ffffff',
    role: 'Lead Developer',
    liveUrl: 'https://pawmart-store-swart.vercel.app/',
    highlight: true,
  },
  {
    id: 'holocast',
    number: '03',
    title: 'HoloCast',
    category: 'AI & Computer Vision',
    timeline: 'Colab Notebook // Wav2Lip',
    problem: 'Digital communication platforms lack engaging, human-like video responses generated on-the-fly from plain text.',
    solution: 'AI system converting arbitrary text into realistic, emotion-aware talking-head video broadcasts with frame-accurate lip synchronization.',
    process: 'Employed Wav2Lip deep neural networks for accurate lip-syncing and Coqui TTS for expressive speech synthesis, configured for interactive execution via Google Colab notebook.',
    tech: ['Python', 'Wav2Lip', 'Google Colab', 'Coqui TTS', 'PyTorch', 'Streamlit', 'OpenCV'],
    logo: 'HC',
    logoBg: '#22c55e',
    role: 'Generative AI Developer',
    liveUrl: null,
    githubUrl: 'https://github.com/VISHNUVRK2001/Wav2Lip',
    highlight: true,
  },
  {
    id: 'research-collab',
    number: '04',
    title: 'Research Collab',
    category: 'Full Stack Systems',
    timeline: 'Live Production',
    problem: 'Managing complex research topics, academic submissions, document versioning, and approval workflows across institutions is fragmented.',
    solution: 'Centralized collaboration platform where administrators publish research themes, and researchers submit findings and track approvals.',
    process: 'Engineered a MERN platform with role-based access control, Multer file processing, AWS S3 cloud storage, and Swagger UI documentation.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS S3', 'Multer', 'Swagger UI'],
    logo: 'RC',
    logoBg: '#82a43a',
    role: 'Full Stack Architect',
    liveUrl: 'https://reactapp-chi-pink.vercel.app/login',
    highlight: true,
  },
  {
    id: 'airline-system',
    number: '05',
    title: 'Airline Management System',
    category: 'Full Stack Systems',
    timeline: 'Live Production',
    problem: 'Manual flight booking, class selection, and disconnected ticket distribution cause reservation friction and operational delays.',
    solution: 'End-to-end flight booking platform supporting real-time seat queries, multi-tier seat selection, add-on meals, and automated digital ticketing.',
    process: 'Implemented admin flight schedules, OTP email verification via Nodemailer, AWS S3 cloud ticket archival, and automated PDF boarding passes with verifiable QR codes.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS S3', 'Nodemailer', 'Swagger UI'],
    logo: 'AM',
    logoBg: '#3b82f6',
    role: 'Full Stack Engineer',
    liveUrl: 'https://skyhigh-airline-booking.onrender.com/',
    highlight: true,
  },
  {
    id: 'codegen',
    number: '06',
    title: 'CodeGen CLI',
    category: 'Developer Tools',
    timeline: 'Published NPM Package',
    problem: 'Repetitive boilerplate generation, project bootstrapping, and terminal context-switching slow down software delivery.',
    solution: 'AI-powered terminal assistant generating clean production code, scaffolding project directories, and executing dev workflows from natural language prompts.',
    process: 'Integrated Google AI Studio Gemini API with Node.js & Python for natural language prompt parsing and automated code scaffolding. Published globally as an npm CLI developer tool.',
    tech: ['NPM Package', 'Node.js CLI', 'Python', 'Google AI Studio API', 'Generative AI'],
    logo: 'CG',
    logoBg: '#a855f7',
    role: 'Tooling Creator',
    liveUrl: null,
    githubUrl: 'https://github.com/VISHNUVRK2001/AI-CODEGEN-CLI',
    highlight: true,
  },
  {
    id: 'mask-detection',
    number: '07',
    title: 'Realtime Mask Detection',
    category: 'AI & Computer Vision',
    timeline: 'Live Production',
    problem: 'Automating high-throughput safety compliance monitoring in healthcare and public facilities during health protocols.',
    solution: 'Computer vision pipeline detecting mask compliance in multi-person video streams in real-time with sub-50ms latency.',
    process: 'Trained CNN deep learning models with TensorFlow, streamed multi-threaded video feeds with OpenCV, and wrapped with Flask for browser monitoring.',
    tech: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'HTML5', 'CSS3', 'JavaScript'],
    logo: 'MD',
    logoBg: '#eab308',
    role: 'Computer Vision Engineer',
    liveUrl: 'https://real-time-face-mask-detection-mv18.onrender.com',
    highlight: true,
  }
];

// 4. Experience Data
const EXPERIENCES = [
  {
    role: 'Software Engineer',
    company: 'LTIMindtree (LTM)',
    location: 'Bengaluru, Karnataka',
    period: 'NOV 2025 – PRESENT',
    type: 'Full-time',
    description: [
      'Developed and maintained enterprise client-facing web applications using React.js and modern MERN stack architecture.',
      'Implemented robust code updates, engineered reusable UI components, and integrated secure RESTful API endpoints.',
      'Managed dynamic enterprise content workflows using Contentful CMS and ensured strict WCAG accessibility compliance.',
      'Leveraged modern AI-assisted engineering tools and automated workflows to elevate delivery speed and code maintainability.'
    ],
    tech: ['React.js', 'MERN Stack', 'REST APIs', 'Contentful CMS', 'JavaScript/TypeScript', 'Tailwind CSS']
  },
  {
    role: 'Technical Operations Associate',
    company: 'Aiswarya Industries',
    location: 'Palakkad, Kerala',
    period: 'SEP 2024 – OCT 2025',
    type: 'Part-time',
    description: [
      'Managed corporate database systems, digital records, and internal technical infrastructure with high uptime.',
      'Maintained and optimized the official company website and spearheaded digital transformation initiatives.',
      'Provided advanced technical troubleshooting, streamlined information architecture, and improved internal operations.'
    ],
    tech: ['SQL Databases', 'Web Administration', 'Information Systems', 'IT Automation']
  },
  {
    role: 'Junior Network Engineer Intern',
    company: 'Sternway Innovative World',
    location: 'Ernakulam, Kerala',
    period: 'FEB 2022 – SEP 2022',
    type: 'Internship',
    description: [
      'Conducted on-site technical evaluations across bank branches and ATMs to inspect hardware security and IoT devices.',
      'Tested LAN infrastructure, enterprise routers, SIM-based communication modems, and remote server synchronization.',
      'Installed, calibrated, and maintained ATM security sensor arrays and coordinated directly with bank operations teams.'
    ],
    tech: ['LAN/WAN Networking', 'Router Configuration', 'Hardware Sensors', 'Server Synchronization']
  }
];

// 5. Skills Data
const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', '.NET Basics']
  },
  {
    category: 'Full-Stack Web Development',
    icon: Layers,
    items: ['React 19', 'Node.js', 'Express.js', 'MERN Stack', 'HTML5 & CSS3', 'Tailwind CSS', 'RESTful APIs', 'Next.js']
  },
  {
    category: 'AI, ML & Vision Transformers',
    icon: Brain,
    items: ['Vision Transformers (ViT)', 'PyTorch', 'TensorFlow', 'YOLOv5', 'OpenCV', 'Wave2Lip', 'Generative AI', 'Prompt Engineering', 'Scikit-learn', 'Pandas']
  },
  {
    category: 'Databases & Storage',
    icon: Database,
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'MS SQL Server', 'Redis Caching', 'AWS S3']
  },
  {
    category: 'Cloud, DevOps & Tools',
    icon: Cloud,
    items: ['AWS (S3, EC2)', 'Google Cloud', 'Docker', 'Git & GitHub', 'Vercel', 'Postman', 'Swagger UI', 'npm / CLI']
  },
  {
    category: 'Big Data & Visualization',
    icon: Sparkles,
    items: ['Apache Spark', 'Hadoop', 'Tableau', 'Matplotlib', 'Seaborn', 'Business Analytics']
  },
  {
    category: '3D Modeling & Creative',
    icon: Eye,
    items: ['Blender 3D', 'Autodesk Maya', 'Adobe Photoshop', 'Premiere Pro', 'After Effects']
  }
];

// 6. Education Data
const EDUCATION = [
  {
    degree: 'Master of Business Administration (MBA)',
    specialization: 'Business Analytics',
    institution: 'Chandigarh University | Distance',
    period: '2026 – PRESENT',
    grade: 'In Progress',
    highlight: 'Data-driven decision making, predictive modeling, and strategic tech leadership.'
  },
  {
    degree: 'Bachelor of Engineering (B.E.)',
    specialization: 'Computer Science and Engineering',
    institution: 'Rathinam Technical Campus',
    period: '2022 – 2025',
    grade: 'CGPA: 7.82',
    highlight: 'Core CS algorithms, System Architecture, AI research, and Capstone projects.'
  },
  {
    degree: 'Diploma (3 Years)',
    specialization: 'Information Technology',
    institution: 'Sree Narayana Guru Polytechnic College',
    period: '2019 – 2021',
    grade: 'CGPA: 9.10 (Honors)',
    highlight: 'Solid foundation in network engineering, systems administration, and programming.'
  },
  {
    degree: 'Secondary School Education',
    specialization: 'Science & Mathematics',
    institution: 'Kendriya Vidyalaya Kanjikode (CBSE)',
    period: '2019',
    grade: 'CGPA: 7.20',
    highlight: 'Strong scientific and analytical fundamentals.'
  }
];

// 7. Certifications Data
const CERTIFICATIONS = [
  {
    title: 'The Claude Certified Developer – Foundations (CCDV-F)',
    issuer: 'Anthropic',
    category: 'Generative AI & LLMs',
    badge: 'Premier Certification',
    featured: true
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Coursera (Google)',
    category: 'Data Science & BI',
    badge: 'Professional',
    featured: true
  },
  {
    title: 'Orchid Learning Program – MERN Full-Stack',
    issuer: 'Orchid Tech (3 Months)',
    category: 'Full Stack Web',
    badge: 'Specialization',
    featured: true
  },
  {
    title: 'MERN Stack Front to Back',
    issuer: 'Coursera (Packt)',
    category: 'Full Stack Web',
    badge: 'Advanced',
    featured: false
  },
  {
    title: 'Advanced Prompt Engineering with ChatGPT',
    issuer: 'UpGrad',
    category: 'Generative AI',
    badge: 'AI Mastery',
    featured: true
  },
  {
    title: 'AI for Everyone',
    issuer: 'Coursera (DeepLearning.AI)',
    category: 'Artificial Intelligence',
    badge: 'Foundations',
    featured: false
  },
  {
    title: 'Intro to Python for Data Science',
    issuer: 'DataCamp',
    category: 'Data Science',
    badge: 'DataCamp Certified',
    featured: false
  },
  {
    title: 'Digital Forensics & Network Defense Essentials',
    issuer: 'EC-Council',
    category: 'Cybersecurity',
    badge: 'Security Specialist',
    featured: false
  },
  {
    title: 'Automated Analysis & Software Testing',
    issuer: 'University of Minnesota',
    category: 'Quality Engineering',
    badge: 'QA & Testing',
    featured: false
  }
];

// ==========================================
// PORTFOLIO LOADER (CYBERNETIC BOOT SEQUENCE)
// ==========================================

const PortfolioLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('BOOTSTRAPPING KERNEL // SYSTEM_V1.0.4');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 350);
          return 100;
        }

        const jump = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(prev + jump, 100);

        if (next < 25) {
          setStatusText('BOOTSTRAPPING KERNEL // BANGALORE [12.9716° N, 77.5946° E]');
        } else if (next < 50) {
          setStatusText('CALIBRATING FULL-STACK SYSTEMS // LTIMINDTREE');
        } else if (next < 75) {
          setStatusText('SYNCING PATENT REGISTRY // GOVT OF INDIA GAZETTE');
        } else if (next < 95) {
          setStatusText("MOUNTING RESEARCH PAPER // ICSIE'25 PROCEEDINGS");
        } else {
          setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
        }

        return next;
      });
    }, 45);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        setProgress(100);
        setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
        setTimeout(onComplete, 120);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setStatusText('SYSTEM ONLINE // ACCESS GRANTED');
    setTimeout(onComplete, 120);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        y: '-100%',
        transition: { duration: 0.85, ease: [0.77, 0, 0.175, 1] }
      }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col justify-between p-6 sm:p-12 md:p-16 select-none overflow-hidden font-mono"
    >
      {/* Background Matrix / Radar Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(130,164,58,0.14)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-35 pointer-events-none" />
      
      {/* Top Telemetry Header */}
      <div className="relative z-10 flex justify-between items-center text-[10px] sm:text-xs text-white/40 tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#82a43a] animate-ping" />
          <span className="text-white font-bold tracking-wider">VRK // OS</span>
          <span className="hidden sm:inline text-white/30">• [ 12.9716° N, 77.5946° E ]</span>
        </div>
        <button
          onClick={handleSkip}
          className="px-3 py-1 rounded bg-white/5 hover:bg-[#82a43a]/20 border border-white/10 hover:border-[#82a43a]/50 text-white/60 hover:text-white transition-all cursor-pointer text-[10px] flex items-center gap-1.5"
        >
          <span>SKIP INTRO</span>
          <span className="text-[#82a43a]">[ESC]</span>
        </button>
      </div>

      {/* Central Visual Focus */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Futuristic Cyber Rings & Monogram */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
          {/* Outer Rotating Arc */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-[#82a43a]/40"
          />
          {/* Inner Counter-Rotating Arc with Highlight Segment */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#82a43a] border-r-[#82a43a]/40 shadow-[0_0_20px_rgba(130,164,58,0.4)]"
          />
          {/* Pulse Ripple */}
          <div className="absolute inset-4 rounded-full bg-[#82a43a]/5 animate-ping opacity-30" />

          {/* Central Monogram Badge */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-zinc-950/90 border border-white/20 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(130,164,58,0.25)] group">
            {/* Cyber Corner Brackets */}
            <span className="absolute top-1.5 left-1.5 text-[8px] text-[#82a43a] leading-none">┌</span>
            <span className="absolute top-1.5 right-1.5 text-[8px] text-[#82a43a] leading-none">┐</span>
            <span className="absolute bottom-1.5 left-1.5 text-[8px] text-[#82a43a] leading-none">└</span>
            <span className="absolute bottom-1.5 right-1.5 text-[8px] text-[#82a43a] leading-none">┘</span>

            <span className="text-xl sm:text-2xl font-black font-sans tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">
              V<span className="text-[#82a43a]">RK</span>
            </span>
            <span className="text-[8px] tracking-[0.25em] text-[#82a43a] uppercase font-mono mt-0.5">
              DEV // 2026
            </span>
          </div>
        </div>

        {/* Progress Display */}
        <div className="space-y-4 w-full max-w-sm sm:max-w-md mx-auto">
          {/* Big Digital Numbers */}
          <div className="flex justify-between items-baseline px-1">
            <span className="text-[10px] uppercase tracking-widest text-[#82a43a] font-bold">
              SYSTEM INITIALIZING
            </span>
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_25px_rgba(130,164,58,0.6)]">
              {progress.toString().padStart(3, '0')}<span className="text-base sm:text-lg text-[#82a43a] font-normal">%</span>
            </span>
          </div>

          {/* Glowing Segmented Progress Bar */}
          <div className="w-full h-2 rounded-full bg-zinc-900 border border-white/10 p-0.5 overflow-hidden relative shadow-inner">
            <motion.div 
              className="h-full rounded-full bg-gradient-to-r from-[#82a43a] via-[#a8d348] to-[#82a43a] shadow-[0_0_15px_rgba(130,164,58,0.8)] relative"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.1 }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-3 bg-white blur-[2px] opacity-90" />
            </motion.div>
          </div>

          {/* Dynamic Status Ticker */}
          <div className="h-6 flex items-center justify-center">
            <motion.p 
              key={statusText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] sm:text-xs text-white/70 tracking-widest uppercase truncate font-mono flex items-center gap-2"
            >
              <span className="text-[#82a43a] font-black">›</span>
              <span>{statusText}</span>
            </motion.p>
          </div>
        </div>

      </div>

      {/* Bottom Telemetry Footer */}
      <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-2 text-[9px] sm:text-[10px] text-white/40 tracking-wider">
        <div className="flex items-center gap-4">
          <span>PORTFOLIO_ID: VRK_2026</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">LTIMINDTREE ENGINEER</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">PATENT HOLDER</span>
        </div>
        <div className="flex items-center gap-2 text-[#82a43a]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#82a43a]" />
          <span>PRODUCTION READY</span>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// SUB-COMPONENTS
// ==========================================

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 p-3 sm:p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-[#82a43a]/60 text-white shadow-[0_0_25px_rgba(130,164,58,0.4)] transition-all hover:bg-[#82a43a] hover:scale-110 active:scale-95 group cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 -rotate-90 text-[#82a43a] group-hover:text-black transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Patent', href: '#patent', badge: 'Gazette' },
    { name: 'Research Paper', href: '#research', badge: 'ICSIE\'25' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Inquiry', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      isScrolled 
        ? 'py-3.5 px-4 sm:px-8 lg:px-12 bg-black/85 backdrop-blur-md border-b border-white/5' 
        : 'py-4 sm:py-5 lg:py-8 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-black/90 via-black/40 to-transparent lg:bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 xl:gap-10">
        <a href="#" className="flex items-center gap-3 group shrink-0 mr-4 lg:mr-8 xl:mr-12">
          <span className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-white group-hover:text-[#82a43a] transition-colors">
            VISHNU<span className="text-[#82a43a] font-light">.</span>RK
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#82a43a]/10 border border-[#82a43a]/30 text-[9px] font-mono tracking-wider text-[#82a43a] ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#82a43a] animate-pulse" />
            PATENT HOLDER // LTM
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0">
          <div className="flex items-center gap-3.5 xl:gap-5">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="relative text-[10px] font-black uppercase tracking-[0.25em] text-white/60 hover:text-white transition-all underline-offset-8 hover:underline hover:text-[#82a43a] flex items-center gap-1"
              >
                {link.name}
                {link.badge && (
                  <span className="px-1.5 py-0.2 rounded bg-[#82a43a]/20 border border-[#82a43a]/40 text-[8px] text-[#82a43a] font-mono">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 border-l border-white/10 pl-6">
            <a 
              href="tel:+917306178971"
              className="p-2 rounded-lg text-white/50 hover:text-[#82a43a] hover:bg-white/5 transition-all"
              title="+91 7306178971"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a 
              href="https://github.com/VISHNUVRK2001" 
              className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://www.linkedin.com/in/vishnurk01/" 
              className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile Navigation Toggle */}
        <button 
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#82a43a]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-0 left-0 right-0 min-h-screen bg-black/98 backdrop-blur-2xl z-50 p-8 flex flex-col justify-between"
          >
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="text-xl font-black uppercase text-white">
                VISHNU<span className="text-[#82a43a]">.</span>RK
              </span>
              <button 
                className="text-white p-2"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <div className="flex flex-col space-y-4 py-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-2xl font-black uppercase tracking-tight text-white/80 hover:text-[#82a43a] transition-colors flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#82a43a]/20 text-[#82a43a]">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Connect Direct</p>
              <div className="flex items-center gap-4">
                <a 
                  href="tel:+917306178971"
                  className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#82a43a]"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:vishnuradhakrishnan2001@gmail.com"
                  className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#82a43a]"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href="https://github.com/VISHNUVRK2001" 
                  className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#82a43a]"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/vishnurk01/" 
                  className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-white hover:text-[#82a43a]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // State
  const [isLoading, setIsLoading] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPatent, setCopiedPatent] = useState(false);
  const [activeProjectTab, setActiveProjectTab] = useState('All');

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);
  
  // Modals
  const [isPatentPdfModalOpen, setIsPatentPdfModalOpen] = useState(false);
  const [isResearchPdfModalOpen, setIsResearchPdfModalOpen] = useState(false);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('vishnuradhakrishnan2001@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copyPatentToClipboard = () => {
    navigator.clipboard.writeText(PATENT_DETAILS.appNo);
    setCopiedPatent(true);
    setTimeout(() => setCopiedPatent(false), 2500);
  };

  // Contact Form
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const [submitStatus, setSubmitStatus] = useState<{
    status: 'idle' | 'success' | 'activation_needed' | 'fallback';
    message: string;
    mailToUrl?: string;
    whatsappUrl?: string;
    rawMessage?: string;
  }>({ status: 'idle', message: '' });
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const onSubmit = async (data: ContactForm) => {
    setSubmitStatus({ status: 'idle', message: '' });

    const emailSubject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const emailBody = encodeURIComponent(
      `Hi Vishnu,\n\nMy name is ${data.name} (${data.email}).\n\n${data.message}\n\n---\nSent via Portfolio Contact Form`
    );
    const mailToUrl = `mailto:vishnuradhakrishnan2001@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    const whatsappText = encodeURIComponent(
      `Hi Vishnu, I am ${data.name} (${data.email}).\n\n${data.message}`
    );
    const whatsappUrl = `https://wa.me/917306178971?text=${whatsappText}`;
    const rawMessage = `From: ${data.name} <${data.email}>\nSubject: Portfolio Inquiry\n\n${data.message}`;

    // 1. Try FormSubmit (direct to Vishnu's email)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch("https://formsubmit.co/ajax/vishnuradhakrishnan2001@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: `New Portfolio Inquiry from ${data.name}`,
          _captcha: "false"
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const resJson = await res.json().catch(() => null);

      // Check strictly if FormSubmit confirmed delivery
      if (resJson && (resJson.success === "true" || resJson.success === true)) {
        setSubmitStatus({
          status: 'success',
          message: 'Your inquiry has been transmitted successfully to Vishnu (vishnuradhakrishnan2001@gmail.com)! I will respond promptly.'
        });
        reset();
        return;
      }

      // Check if FormSubmit requires Vishnu's one-time email activation
      if (resJson && typeof resJson.message === 'string' && resJson.message.toLowerCase().includes("activation")) {
        setSubmitStatus({
          status: 'activation_needed',
          message: "Form activation is pending. FormSubmit has dispatched an activation email to vishnuradhakrishnan2001@gmail.com. Check your Inbox or Spam folder and click 'Activate Form' once.",
          mailToUrl,
          whatsappUrl,
          rawMessage
        });
        return;
      }
    } catch {
      // Fall through to fallback
    }

    // 2. Direct fallback
    setSubmitStatus({
      status: 'fallback',
      message: 'Network connection or browser ad-blocker prevented background delivery. Click below to send your pre-filled inquiry immediately via Email or WhatsApp!',
      mailToUrl,
      whatsappUrl,
      rawMessage
    });
  };

  const filteredProjects = activeProjectTab === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeProjectTab);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <PortfolioLoader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div className="relative min-h-screen bg-black text-white selection:bg-[#82a43a] selection:text-black overflow-x-hidden font-sans">
      {/* Background Lighting */}
      <div className="fixed top-[-10%] left-[-10%] w-[550px] h-[550px] bg-[#82a43a]/12 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[650px] h-[650px] bg-[#82a43a]/8 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed top-[45%] right-[-15%] w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none -z-10" />
      
      {/* Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />

      <ScrollToTop />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#82a43a] via-[#a2d043] to-[#82a43a] z-[110] origin-left shadow-[0_0_12px_rgba(130,164,58,0.7)]" 
        style={{ scaleX }} 
      />

      <Nav />

      <main className="relative z-10">
        {/* ==========================================
            1. HERO SECTION
            ========================================== */}
        <section id="home" className="min-h-screen flex flex-col lg:flex-row relative">
          <div className="w-full lg:w-3/5 p-6 sm:p-10 md:p-16 lg:p-20 xl:p-28 flex flex-col justify-center min-h-[50vh] lg:min-h-screen pt-10 sm:pt-14 lg:pt-32">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#82a43a]/10 border border-[#82a43a]/30 text-[#82a43a] text-[10px] font-mono tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#82a43a] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#82a43a]" />
                </span>
                <span>SOFTWARE ENGINEER // CLAUDE CERTIFIED DEVELOPER</span>
              </div>

              <h1 className="text-white text-4xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[100px] leading-[0.93] font-black uppercase tracking-tighter">
                Hi, I am <br />
                <span className="text-[#82a43a] drop-shadow-[0_0_35px_rgba(130,164,58,0.3)]">
                  Vishnu RK.
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/70 font-light max-w-2xl leading-relaxed">
                Software Engineer at <strong className="text-white font-semibold">LTIMindtree</strong>, published patent co-inventor, and conference research author. Experienced in MERN full-stack architecture, high-performance web systems, and Vision Transformers (ViT) for cardiac diagnostic imaging.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  'Published Patent Co-Inventor',
                  'National Conference Research Author',
                  'MERN Stack Architecture',
                  'Vision Transformers (ViT) & PyTorch',
                  'Claude Certified Developer',
                  'MBA in Business Analytics'
                ].map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-white/70 hover:border-[#82a43a]/50 hover:text-white transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#patent" 
                  className="btn-ref-solid flex items-center justify-center gap-3 glow-on-hover px-8 py-4 rounded-xl cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  View Published Patent
                </a>
                <a 
                  href="#research" 
                  className="btn-ref-outline flex items-center justify-center gap-3 py-4 px-8 rounded-xl cursor-pointer"
                >
                  View Research Paper & Certificate
                  <BookOpen className="w-4 h-4" />
                </a>
              </div>

              <div className="pt-6 md:pt-8 flex flex-wrap gap-8 sm:gap-12 border-t border-white/10 mt-4">
                <div className="space-y-1">
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#82a43a]" /> Current Role
                  </p>
                  <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#82a43a]/50">
                    Software Engineer @ LTIMindtree
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#82a43a]" /> Base Location
                  </p>
                  <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#82a43a]/50">
                    Bengaluru / Palakkad, IN
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#82a43a]" /> Credentials
                  </p>
                  <p className="text-xs sm:text-sm font-bold uppercase underline underline-offset-4 decoration-[#82a43a]/50">
                    B.E. (CSE) • MBA (Analytics)
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-2/5 h-[50vh] sm:h-[60vh] lg:h-screen lg:sticky lg:top-0 order-first lg:order-last bg-zinc-950 overflow-hidden group border-b lg:border-l border-white/10 relative">
            {/* Desktop Top-Left HUD */}
            <div className="hidden lg:flex absolute top-6 left-6 z-20 pointer-events-none font-mono text-[9px] text-white/50 tracking-widest items-center gap-1">
              <span className="text-[#82a43a] font-bold">+</span> CAM_01 // VISHNU_RADHAKRISHNAN
            </div>

            {/* Desktop Top-Right HUD Badge */}
            <div className="hidden lg:block absolute top-6 right-6 z-20 pointer-events-none font-mono text-[9px] text-[#82a43a] tracking-widest border border-[#82a43a]/40 bg-black/60 backdrop-blur px-2.5 py-1 rounded">
              LTM_ENGINEER // DEV
            </div>

            {/* Desktop Bottom-Left Telemetry */}
            <div className="hidden lg:block absolute bottom-6 left-6 z-20 pointer-events-none font-mono text-[9px] text-white/50 tracking-widest">
              [ 12.9716° N, 77.5946° E ] // BANGALORE
            </div>

            {/* Mobile Bottom HUD Telemetry Strip - 100% Face & Header Clearance */}
            <div className="lg:hidden absolute bottom-0 left-0 right-0 z-20 px-4 py-3 bg-gradient-to-t from-black via-black/85 to-transparent flex items-center justify-between font-mono text-[9px] tracking-wider pointer-events-none border-b border-white/5">
              <div className="flex items-center gap-2 text-white/70">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#82a43a] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#82a43a]" />
                </span>
                <span className="text-white/90 font-bold">+ CAM_01</span>
                <span className="text-white/30">//</span>
                <span className="text-[#82a43a] font-bold">BLR</span>
                <span className="text-white/40 hidden sm:inline">[12.9716° N, 77.5946° E]</span>
              </div>
              <div className="text-[#82a43a] border border-[#82a43a]/50 bg-black/80 backdrop-blur px-2.5 py-1 rounded text-[8px] tracking-widest font-bold shadow-[0_0_12px_rgba(130,164,58,0.25)]">
                LTM_ENGINEER // DEV
              </div>
            </div>

            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              src="/1000086292.png" 
              alt="Vishnu Radhakrishnan" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.src = 'https://images.pxhere.com/photos/b3/ef/dark_portrait_man_face_eyewear_male_glasses_adult-1188331.jpg!d';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </section>

        {/* ==========================================
            2. PATENT SECTION (WITH OFFICIAL PDF VIEWER)
            ========================================== */}
        <section id="patent" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 relative bg-zinc-950/80">
          <div className="max-w-7xl mx-auto space-y-16">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#82a43a]/15 border border-[#82a43a]/40 text-[#82a43a] text-xs font-mono tracking-widest uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  THE PATENT OFFICE // GOVERNMENT OF INDIA
                </div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                  Published Patent
                </h2>
                <p className="text-sm font-mono text-white/50 tracking-wider">
                  OFFICIAL GAZETTE PUBLICATION • SECTION 11A, THE PATENTS ACT
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={copyPatentToClipboard}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#82a43a]/20 border border-white/15 hover:border-[#82a43a]/50 text-xs font-mono transition-all cursor-pointer"
                  title="Click to copy Patent Application Number"
                >
                  {copiedPatent ? (
                    <>
                      <Check className="w-4 h-4 text-[#82a43a]" />
                      <span className="text-[#82a43a] font-bold">Copied: {PATENT_DETAILS.appNo}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white/60" />
                      <span>App No: <strong>{PATENT_DETAILS.appNo}</strong></span>
                    </>
                  )}
                </button>
                <span className="px-4 py-2.5 rounded-xl bg-[#82a43a]/20 border border-[#82a43a]/50 text-xs font-mono font-bold text-[#82a43a]">
                  Published: {PATENT_DETAILS.publishedDate}
                </span>
              </div>
            </div>

            {/* Patent Deep Dive & Embedded PDF Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Patent Description & Innovations (6 Cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase text-[#82a43a] tracking-widest">
                    Title of Invention
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                    {PATENT_DETAILS.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/60 pt-1">
                    <span><strong>Role:</strong> Co-Inventor</span>
                    <span>•</span>
                    <span><strong>Authority:</strong> Indian Patent Office</span>
                    <span>•</span>
                    <span><strong>Application:</strong> {PATENT_DETAILS.appNo}</span>
                  </div>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed font-light bg-black/60 p-6 sm:p-8 rounded-2xl border border-white/10">
                  <p>{PATENT_DETAILS.summary}</p>
                  <p>
                    Published in the official Patent Office Journal, Government of India. The architecture combines convolutional neural features and Vision Transformers (ViT) to deliver automated, radiologist-level angiogram blockage detection.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40">
                    // KEY PATENT CLAIMS & INNOVATIONS
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {PATENT_DETAILS.keyInnovations.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-zinc-950 border border-white/10 space-y-1">
                        <p className="text-xs font-bold text-[#82a43a] font-mono">{item.title}</p>
                        <p className="text-xs text-white/70 font-light">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={PATENT_DETAILS.pdfUrl}
                    className="btn-ref-solid inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Gazette PDF
                  </a>
                  <a
                    href={PATENT_DETAILS.pdfUrl}
                    download="Patent_Journal_Published_Vishnu_RK.pdf"
                    className="btn-ref-outline inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Download Gazette PDF
                  </a>
                </div>
              </div>

              {/* Right Column: EMBEDDED OFFICIAL PATENT PDF VIEWER (6 Cols) */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                  <span className="flex items-center gap-1.5 text-[#82a43a]">
                    <FileText className="w-3.5 h-3.5" />
                    OFFICIAL PATENT JOURNAL DOCUMENT
                  </span>
                  <button 
                    onClick={() => setIsPatentPdfModalOpen(true)}
                    className="flex items-center gap-1 text-white hover:text-[#82a43a] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Fullscreen</span>
                  </button>
                </div>

                {/* PDF Viewer Container */}
                <div className="relative rounded-2xl bg-zinc-950 border-2 border-[#82a43a]/40 shadow-[0_0_40px_rgba(130,164,58,0.15)] overflow-hidden h-[540px] flex flex-col">
                  {/* Top Viewer Bar */}
                  <div className="px-4 py-3 bg-black/90 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="w-2 h-2 rounded-full bg-[#82a43a]" />
                      <span className="truncate max-w-[200px] sm:max-w-xs">{PATENT_DETAILS.originalFilename}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a 
                        href={PATENT_DETAILS.pdfUrl}
                        className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white"
                        title="Open PDF"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button 
                        onClick={() => setIsPatentPdfModalOpen(true)}
                        className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                        title="View Fullscreen"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Embedded Iframe Reader */}
                  <div className="relative flex-1 bg-zinc-900 w-full h-full">
                    <iframe 
                      src={`${PATENT_DETAILS.pdfUrl}#toolbar=1&navpanes=0`} 
                      title="Official Indian Patent Journal"
                      className="w-full h-full border-0"
                    />
                  </div>

                  {/* Mobile Direct Download Bar */}
                  <div className="p-3 bg-black/90 border-t border-white/10 text-center flex sm:hidden justify-between items-center text-xs font-mono">
                    <span className="text-white/60">Official Gazette PDF (152 KB)</span>
                    <a 
                      href={PATENT_DETAILS.pdfUrl} 
                      className="text-[#82a43a] font-bold underline"
                    >
                      Open PDF
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==========================================
            3. RESEARCH PAPER & CONFERENCE CERTIFICATE SECTION
            ========================================== */}
        <section id="research" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-black relative">
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#82a43a]/15 border border-[#82a43a]/40 text-[#82a43a] text-xs font-mono tracking-widest uppercase">
                  <BookOpen className="w-3.5 h-3.5" />
                  SCIENTIFIC RESEARCH & CONFERENCE PUBLICATION
                </div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                  Research Presentation
                </h2>
                <p className="text-sm font-mono text-white/50 tracking-wider">
                  NATIONAL CONFERENCE PROCEEDINGS // ISBN: {RESEARCH_DETAILS.isbn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-mono text-white/80">
                  Conference: <strong>ICSIE'25</strong>
                </span>
                <span className="px-4 py-2 rounded-xl bg-[#82a43a]/20 border border-[#82a43a]/50 text-xs font-mono font-bold text-[#82a43a]">
                  Date: {RESEARCH_DETAILS.presentationDate}
                </span>
              </div>
            </div>

            {/* Conference Paper Metadata & Overview */}
            <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950 border border-white/10 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-[#82a43a] tracking-widest">
                  Published Paper Title
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
                  {RESEARCH_DETAILS.paperTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <p className="text-white/40 uppercase">Conference</p>
                  <p className="text-white font-bold">{RESEARCH_DETAILS.conferenceName}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <p className="text-white/40 uppercase">Organised By</p>
                  <p className="text-white font-bold">{RESEARCH_DETAILS.organizer}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <p className="text-white/40 uppercase">Proceedings ISBN</p>
                  <p className="text-[#82a43a] font-bold text-sm">{RESEARCH_DETAILS.isbn}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                  <p className="text-white/40 uppercase">Department</p>
                  <p className="text-white font-bold">{RESEARCH_DETAILS.institution}</p>
                </div>
              </div>

              {/* Authors List */}
              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-white/40 mr-2">Authors:</span>
                {RESEARCH_DETAILS.authors.map((author, aIdx) => (
                  <span 
                    key={aIdx} 
                    className={`text-xs font-mono px-3 py-1 rounded-lg border ${
                      author.includes('Vishnu') 
                        ? 'bg-[#82a43a]/20 border-[#82a43a]/60 text-white font-bold' 
                        : 'bg-white/[0.03] border-white/10 text-white/60'
                    }`}
                  >
                    {author}
                  </span>
                ))}
              </div>
            </div>

            {/* Split Row: Certificate Showcase (Left) + Research Paper PDF Reader (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT: CERTIFICATE SHOWCASE (6 COLS) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                  <span className="flex items-center gap-1.5 text-[#82a43a]">
                    <Award className="w-3.5 h-3.5" />
                    PRESENTATION CERTIFICATE // ICSIE'25
                  </span>
                  <button 
                    onClick={() => setIsCertificateModalOpen(true)}
                    className="flex items-center gap-1 text-white hover:text-[#82a43a] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </button>
                </div>

                {/* Certificate Image Frame */}
                <div 
                  className="relative group rounded-2xl bg-zinc-950 border-2 border-[#82a43a]/40 p-4 shadow-[0_0_40px_rgba(130,164,58,0.15)] hover:border-[#82a43a] transition-all overflow-hidden cursor-pointer"
                  onClick={() => setIsCertificateModalOpen(true)}
                >
                  <div className="relative aspect-[1492/1054] w-full rounded-xl overflow-hidden bg-black flex items-center justify-center">
                    <img 
                      src={RESEARCH_DETAILS.certificateImgUrl} 
                      alt="National Conference Certificate of Presentation" 
                      className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur border border-white/20 text-xs font-mono text-[#82a43a] flex items-center gap-2">
                        <Maximize2 className="w-4 h-4" />
                        Click to Enlarge Certificate
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 flex justify-between items-center text-xs font-mono text-white/50">
                    <span>Organized by Karpagam Academy of Higher Education</span>
                    <span className="text-[#82a43a] font-bold">21 March 2025</span>
                  </div>
                </div>
              </div>

              {/* RIGHT: RESEARCH PAPER PDF READER (6 COLS) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-white/50 px-1">
                  <span className="flex items-center gap-1.5 text-[#82a43a]">
                    <FileText className="w-3.5 h-3.5" />
                    CONFERENCE RESEARCH PAPER (MANUSCRIPT)
                  </span>
                  <button 
                    onClick={() => setIsResearchPdfModalOpen(true)}
                    className="flex items-center gap-1 text-white hover:text-[#82a43a] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Fullscreen</span>
                  </button>
                </div>

                {/* Paper PDF Viewer */}
                <div className="relative rounded-2xl bg-zinc-950 border-2 border-[#82a43a]/40 shadow-[0_0_40px_rgba(130,164,58,0.15)] overflow-hidden h-[420px] sm:h-[460px] flex flex-col">
                  <div className="px-4 py-3 bg-black/90 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="w-2 h-2 rounded-full bg-[#82a43a]" />
                      <span className="truncate max-w-[200px] sm:max-w-xs">CardioVision_Research_Paper.pdf</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a 
                        href={RESEARCH_DETAILS.paperPdfUrl}
                        className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white"
                        title="Open PDF"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button 
                        onClick={() => setIsResearchPdfModalOpen(true)}
                        className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                        title="View Fullscreen"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="relative flex-1 bg-zinc-900 w-full h-full">
                    <iframe 
                      src={`${RESEARCH_DETAILS.paperPdfUrl}#toolbar=1&navpanes=0`} 
                      title="CardioVision Research Paper"
                      className="w-full h-full border-0"
                    />
                  </div>

                  <div className="p-3 bg-black/90 border-t border-white/10 text-center flex sm:hidden justify-between items-center text-xs font-mono">
                    <span className="text-white/60">Manuscript PDF (147 KB)</span>
                    <a 
                      href={RESEARCH_DETAILS.paperPdfUrl} 
                      className="text-[#82a43a] font-bold underline"
                    >
                      Open PDF
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://cardiovisionai.onrender.com"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#82a43a] hover:bg-[#749633] text-black font-black text-xs font-mono shadow-[0_0_20px_rgba(130,164,58,0.45)] hover:shadow-[0_0_30px_rgba(130,164,58,0.7)] transition-all cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live App Preview
                  </a>
                  <a
                    href={RESEARCH_DETAILS.paperPdfUrl}
                    className="btn-ref-solid inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Read Full Paper
                  </a>
                  <a
                    href={RESEARCH_DETAILS.paperPdfUrl}
                    download="CardioVision_Research_Paper_Vishnu_RK.pdf"
                    className="btn-ref-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Download Paper
                  </a>
                </div>
              </div>

            </div>

            {/* Deep Technical Architecture of CardioVision AI (ViT) */}
            <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950/80 border border-white/10 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#82a43a] uppercase tracking-wider">
                  System Architecture & Deep Learning Specifications
                </span>
                <h4 className="text-xl sm:text-2xl font-black uppercase text-white">
                  CardioVision AI Technical Architecture (Vision Transformers)
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-5 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#82a43a] font-bold">
                    <Brain className="w-4 h-4" />
                    <span>AI Model Layer (ViT)</span>
                  </div>
                  <p className="text-white/70 leading-relaxed font-light">
                    {RESEARCH_DETAILS.architecture.specs}
                  </p>
                  <p className="text-white/50 text-[11px] pt-1">
                    Fine-tuned Vision Transformer architecture with patch segmentation, multi-head self-attention, and arterial stenosis severity ranking.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#82a43a] font-bold">
                    <Terminal className="w-4 h-4" />
                    <span>Backend Layer (Flask API)</span>
                  </div>
                  <p className="text-white/70 leading-relaxed font-light">
                    {RESEARCH_DETAILS.architecture.backend}
                  </p>
                  <p className="text-white/50 text-[11px] pt-1">
                    Handles asynchronous image preprocessing (224x224 resize, normalization), model inference orchestration, and hospital routing.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-black border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#82a43a] font-bold">
                    <Layers className="w-4 h-4" />
                    <span>Frontend & UI Layer</span>
                  </div>
                  <p className="text-white/70 leading-relaxed font-light">
                    {RESEARCH_DETAILS.architecture.frontend}
                  </p>
                  <p className="text-white/50 text-[11px] pt-1">
                    Drag-and-drop angiogram scanner UI, confidence scoring badges, and location-based cardiovascular hospital recommendations.
                  </p>
                </div>
              </div>
            </div>


          </div>
        </section>

        {/* ==========================================
            4. WORK EXPERIENCE SECTION
            ========================================== */}
        <section id="experience" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  04 / Career Journey
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                  Professional Experience
                </h2>
              </div>
              <p className="text-xs font-mono text-white/40 max-w-xs">
                // ENTERPRISE SOFTWARE ENGINEERING & NETWORK INFRASTRUCTURE
              </p>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 md:before:left-8 before:w-0.5 before:bg-white/10">
              {EXPERIENCES.map((exp, index) => (
                <div key={index} className="relative pl-10 md:pl-20 group">
                  <div className="absolute left-1.5 md:left-6.5 top-2 w-3.5 h-3.5 rounded-full bg-black border-2 border-[#82a43a] group-hover:bg-[#82a43a] group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(130,164,58,0.5)]" />

                  <div className="p-6 sm:p-10 rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-[#82a43a]/40 transition-all duration-300 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white group-hover:text-[#82a43a] transition-colors">
                            {exp.role}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[9px] font-mono text-white/60">
                            {exp.type}
                          </span>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-white/80 mt-1">
                          {exp.company} <span className="text-white/40 font-normal">• {exp.location}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-[#82a43a]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-3 text-sm sm:text-base text-white/70 font-light leading-relaxed">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-[#82a43a] font-bold mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span 
                          key={t}
                          className="text-[10px] font-mono px-3 py-1 rounded-md bg-white/[0.02] border border-white/10 text-white/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            5. PROJECTS SECTION (SELECTED WORKS)
            ========================================== */}
        <section id="projects" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto space-y-16">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
              <div className="space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#82a43a]" />
                  05 / Engineered Solutions
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                  Featured Projects
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 bg-zinc-950 p-1.5 rounded-2xl border border-white/10">
                {['All', 'Full Stack Systems', 'AI & Computer Vision', 'Developer Tools'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveProjectTab(tab)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                      activeProjectTab === tab
                        ? 'bg-[#82a43a] text-black font-bold shadow-[0_0_15px_rgba(130,164,58,0.4)]'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {filteredProjects.map((project) => (
                <motion.div 
                  key={project.id}
                  layout
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className={`p-6 sm:p-10 md:p-12 transition-all duration-300 bg-zinc-950/90 border ${
                    project.highlight 
                      ? 'border-[#82a43a]/40 hover:border-[#82a43a] shadow-[0_0_35px_rgba(130,164,58,0.12)]' 
                      : 'border-white/10 hover:border-[#82a43a]/50'
                  } rounded-2xl group flex flex-col justify-between relative overflow-hidden shadow-2xl`}
                >
                  <span className="absolute top-6 right-8 text-7xl sm:text-8xl font-black font-mono text-white/[0.03] group-hover:text-[#82a43a]/10 transition-colors pointer-events-none select-none">
                    {project.number}
                  </span>

                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="transition-transform group-hover:scale-110">
                        <div 
                          className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl shadow-2xl relative overflow-hidden border border-white/10"
                          style={{ backgroundColor: project.logoBg }}
                        >
                          <span className="text-black font-black text-2xl relative z-10">{project.logo}</span>
                          <div className="absolute inset-0 opacity-10 bg-black/20" />
                        </div>
                      </div>

                      <div className="text-right space-y-1">
                        <span className="text-[10px] font-mono text-white/40 uppercase bg-white/[0.03] px-3 py-1 rounded border border-white/5 inline-block">
                          {project.role}
                        </span>
                        <p className="text-[10px] font-mono text-white/30">{project.timeline}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#82a43a] uppercase tracking-wider">
                          // {project.category}
                        </span>
                        {project.liveUrl && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            LIVE DEPLOYMENT
                          </span>
                        )}
                        {project.githubUrl && (
                          <span className="px-2 py-0.5 rounded bg-[#82a43a]/20 border border-[#82a43a]/40 text-[9px] font-mono text-[#82a43a] font-bold flex items-center gap-1.5">
                            <Github className="w-3 h-3 text-[#82a43a]" />
                            {project.id === 'holocast' ? 'GOOGLE COLAB' : 'NPM PACKAGE'}
                          </span>
                        )}
                        {project.patentLinked && (
                          <span className="px-2 py-0.5 rounded bg-[#82a43a]/20 border border-[#82a43a]/40 text-[9px] font-mono text-[#82a43a]">
                            PATENTED
                          </span>
                        )}
                        {project.researchLinked && (
                          <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/40 text-[9px] font-mono text-blue-400">
                            ICSIE'25 PAPER
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white group-hover:text-[#82a43a] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                        <p className="text-[9px] font-mono uppercase text-red-400/80 mb-1">Challenge / Problem</p>
                        <p className="text-white/60 font-light leading-relaxed">{project.problem}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                        <p className="text-[9px] font-mono uppercase text-[#82a43a] mb-1">Architecture / Solution</p>
                        <p className="text-white/80 font-light leading-relaxed">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tech.map((t) => (
                        <span 
                          key={t}
                          className="text-[10px] font-mono uppercase border border-white/10 px-2.5 py-1 rounded text-white/50 group-hover:border-white/20 hover:!border-[#82a43a] hover:!text-[#82a43a] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 relative z-10">
                    {project.liveUrl ? (
                      <div className="space-y-3">
                        {/* LIVE PREVIEW BUTTON */}
                        <motion.a
                          href={project.liveUrl}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="group/btn relative inline-flex items-center justify-between gap-4 w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-[#82a43a] via-[#749633] to-[#82a43a] text-white font-black text-xs uppercase tracking-widest border border-[#a8cf4e]/60 shadow-[0_0_20px_rgba(130,164,58,0.45)] hover:shadow-[0_0_40px_rgba(130,164,58,0.85)] transition-all duration-300 overflow-hidden animate-attention-pulse cursor-pointer"
                        >
                          <div className="absolute inset-0 w-2/3 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none animate-shimmer-sweep" />
                          <div className="absolute -inset-1 bg-gradient-to-r from-[#82a43a] to-[#99c43d] opacity-40 blur-md group-hover/btn:opacity-75 transition-opacity pointer-events-none" />

                          <span className="relative flex items-center gap-3 z-10">
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" />
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-white shadow-[0_0_10px_#ffffff]" />
                            </span>
                            <span className="tracking-[0.2em] drop-shadow-sm">LIVE PREVIEW AVAILABLE</span>
                          </span>

                          <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-lg bg-black/25 border border-white/20 group-hover/btn:bg-black/40 group-hover/btn:border-white/40 transition-colors">
                            <ExternalLink className="w-4 h-4 text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </span>
                        </motion.a>

                        {project.id === 'cardiovision' && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            <a 
                              href="#patent" 
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#82a43a]/15 hover:bg-[#82a43a]/30 border border-[#82a43a]/40 text-xs font-mono text-[#82a43a] transition-colors"
                            >
                              <Award className="w-3.5 h-3.5" />
                              <span>View Indian Patent</span>
                            </a>
                            <a 
                              href="#research" 
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white/80 transition-colors"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-[#82a43a]" />
                              <span>Read Research Paper</span>
                            </a>
                          </div>
                        )}
                      </div>
                    ) : project.githubUrl ? (
                      /* GITHUB REPOSITORY REDIRECT BUTTON */
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="group/btn relative inline-flex items-center justify-between gap-4 w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white font-black text-xs uppercase tracking-widest border border-[#82a43a]/60 shadow-[0_0_20px_rgba(130,164,58,0.3)] hover:shadow-[0_0_35px_rgba(130,164,58,0.7)] hover:border-[#82a43a] transition-all duration-300 overflow-hidden animate-attention-pulse cursor-pointer"
                      >
                        <div className="absolute inset-0 w-2/3 h-full bg-gradient-to-r from-transparent via-[#82a43a]/20 to-transparent pointer-events-none animate-shimmer-sweep" />
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#82a43a]/30 to-[#99c43d]/30 opacity-30 blur-md group-hover/btn:opacity-60 transition-opacity pointer-events-none" />

                        <span className="relative flex items-center gap-3 z-10">
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#82a43a] opacity-85" />
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#82a43a] shadow-[0_0_10px_#82a43a]" />
                          </span>
                          <span className="tracking-[0.2em] drop-shadow-sm text-white group-hover/btn:text-[#82a43a] transition-colors flex items-center gap-2">
                            <Github className="w-4 h-4 text-[#82a43a]" />
                            {project.id === 'holocast' ? 'VIEW COLAB REPOSITORY' : 'VIEW NPM CLI REPOSITORY'}
                          </span>
                        </span>

                        <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-lg bg-black/40 border border-white/20 group-hover/btn:bg-[#82a43a] group-hover/btn:border-[#82a43a] transition-colors">
                          <ExternalLink className="w-4 h-4 text-white group-hover/btn:text-black transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </span>
                      </motion.a>
                    ) : project.id === 'cardiovision' ? (
                      <div className="flex flex-wrap gap-2">
                        <a 
                          href="#patent" 
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#82a43a]/15 hover:bg-[#82a43a]/30 border border-[#82a43a]/40 text-xs font-mono text-[#82a43a] transition-colors"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Indian Patent</span>
                        </a>
                        <a 
                          href="#research" 
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white/80 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[#82a43a]" />
                          <span>Read Research Paper</span>
                        </a>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/10 text-[10px] font-mono tracking-widest text-white/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <span>PRODUCTION GRADE CODEBASE // ARCHIVED REPO</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            6. SKILLS & TECHNICAL ARSENAL SECTION
            ========================================== */}
        <section id="skills" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-zinc-950/60">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-2">
                <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  06 / Technical Capabilities
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                  Skills & Tooling
                </h2>
              </div>
              <p className="text-xs font-mono text-white/40 max-w-xs">
                // COMPREHENSIVE PRODUCTION STACK & MACHINE LEARNING FRAMEWORKS
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {SKILL_GROUPS.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <div 
                    key={idx}
                    className="p-6 sm:p-8 rounded-2xl bg-black/80 border border-white/10 hover:border-[#82a43a]/40 transition-all space-y-5 group"
                  >
                    <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                      <div className="p-2.5 rounded-xl bg-[#82a43a]/10 text-[#82a43a] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span 
                          key={skill}
                          className="text-[11px] font-mono px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-white/70 hover:border-[#82a43a] hover:text-[#82a43a] hover:bg-[#82a43a]/5 transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==========================================
            7. EDUCATION & CERTIFICATIONS SECTION
            ========================================== */}
        <section id="education" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto space-y-20">
            
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    07 / Academic Pedigree
                  </p>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white">
                    Education
                  </h2>
                </div>
                <p className="text-xs font-mono text-white/40">
                  // DEGREES & FORMAL ACCREDITATIONS
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EDUCATION.map((edu, idx) => (
                  <div 
                    key={idx}
                    className="p-6 sm:p-8 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-[#82a43a]/40 transition-all space-y-4"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#82a43a] bg-[#82a43a]/10 px-2.5 py-1 rounded">
                          {edu.period}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black uppercase text-white mt-2">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-white/80">{edu.specialization}</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-white/90 bg-white/5 border border-white/10 px-3 py-1 rounded-lg shrink-0">
                        {edu.grade}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-white/50">{edu.institution}</p>
                    <p className="text-xs sm:text-sm text-white/70 font-light pt-2 border-t border-white/5">
                      {edu.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12 pt-8 border-t border-white/10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    08 / Industry Verified
                  </p>
                  <h3 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">
                    Certifications
                  </h3>
                </div>
                <p className="text-xs font-mono text-white/40">
                  // ANTHROPIC, GOOGLE, PACKT & DEEPLEARNING.AI
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div 
                    key={idx}
                    className={`p-6 rounded-2xl border transition-all space-y-4 ${
                      cert.featured 
                        ? 'bg-gradient-to-br from-zinc-950 to-black border-[#82a43a]/40 hover:border-[#82a43a]' 
                        : 'bg-zinc-950/60 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono uppercase text-[#82a43a] tracking-wider">
                        {cert.category}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[8px] font-mono bg-white/5 border border-white/10 text-white/60">
                        {cert.badge}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {cert.title}
                    </h4>

                    <p className="text-xs font-mono text-white/50 pt-2 border-t border-white/5 flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#82a43a]" />
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ==========================================
            8. ABOUT & ETHOS SECTION
            ========================================== */}
        <section id="about" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 border-b border-white/10 bg-zinc-950/80">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="space-y-6">
                <p className="text-xs font-black uppercase tracking-widest text-[#82a43a] flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  09 / Engineering Philosophy
                </p>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
                  The <br /> Software <br /> Mindset
                </h2>
                <div className="space-y-4 text-base sm:text-lg text-white/70 font-light leading-relaxed">
                  <p>
                    Software Engineer at LTIMindtree Bengaluru, published Indian patent co-inventor, and national conference research author with verified expertise across full-stack systems and artificial intelligence.
                  </p>
                  <p>
                    From engineering client-facing React web platforms and low-latency REST APIs to designing Vision Transformers (ViT) for cardiac diagnostic imaging, I bridge algorithmic precision with scalable business solutions.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Published Patent', val: 'Cardio Vision AI (Govt. of India)', icon: Award },
                  { label: 'Conference Paper', val: "ICSIE'25 Proceedings (ISBN)", icon: BookOpen },
                  { label: 'Current Role', val: 'Software Engineer @ LTIMindtree', icon: Briefcase },
                  { label: 'Education', val: 'B.E. (CSE) + MBA (Analytics)', icon: GraduationCap }
                ].map((stat, sIdx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={sIdx} className="bg-black p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#82a43a]/40 transition-all space-y-3">
                      <div className="flex justify-between items-center">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-[#82a43a]">{stat.label}</p>
                        <Icon className="w-4 h-4 text-white/40" />
                      </div>
                      <p className="text-lg font-black uppercase tracking-tight text-white">{stat.val}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            9. INQUIRY & CONTACT SECTION
            ========================================== */}
        <section id="contact" className="py-24 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 bg-black relative">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-16">
            
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-[0.4em] text-[#82a43a] flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#82a43a] animate-ping" />
                INITIATE COLLABORATION
              </p>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white">
                Send Inquiry
              </h2>
              <p className="text-xs sm:text-sm font-mono text-white/50 max-w-xl mx-auto">
                Available for engineering roles, technical consultancies, and collaborative AI innovations.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-3xl space-y-6 text-left bg-zinc-950 p-6 sm:p-12 md:p-16 border border-white/10 rounded-3xl relative shadow-2xl">
              <div className="grid md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">01. Your Name</label>
                  <input 
                    {...register('name')} 
                    placeholder="E.g. Elon Musk" 
                    className="w-full bg-black/60 border border-white/10 focus:border-[#82a43a] focus:bg-black p-4 rounded-xl outline-none transition-all text-sm font-medium" 
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">02. Email Address</label>
                  <input 
                    {...register('email')} 
                    placeholder="elon@x.com" 
                    className="w-full bg-black/60 border border-white/10 focus:border-[#82a43a] focus:bg-black p-4 rounded-xl outline-none transition-all text-sm font-medium" 
                  />
                  {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.email.message}</p>}
                </div>
              </div>
              
              <div className="space-y-2 relative z-10">
                <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">03. Project Briefing / Inquiry</label>
                <textarea 
                  {...register('message')} 
                  placeholder="Outline your engineering requirements, collaboration opportunities, or goals..." 
                  rows={5} 
                  className="w-full bg-black/60 border border-white/10 focus:border-[#82a43a] focus:bg-black p-4 rounded-xl outline-none transition-all resize-none text-sm font-medium" 
                />
                {errors.message && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.message.message}</p>}
              </div>

              {/* Status Feedback Banner */}
              {submitStatus.status === 'success' && (
                <div className="p-5 rounded-2xl bg-[#82a43a]/15 border border-[#82a43a]/40 text-[#82a43a] flex items-start gap-3 text-xs font-mono">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-sm tracking-wide uppercase text-white">Inquiry Dispatched Successfully</p>
                    <p className="leading-relaxed text-[#82a43a]">{submitStatus.message}</p>
                  </div>
                </div>
              )}

              {submitStatus.status === 'activation_needed' && (
                <div className="p-6 rounded-2xl bg-amber-950/40 border-2 border-amber-500/50 space-y-4 text-xs font-mono shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                  <div className="flex items-start gap-3 text-amber-400">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <p className="font-bold text-amber-300 text-sm tracking-wide uppercase">
                        Action Required: One-Time Form Activation
                      </p>
                      <p className="leading-relaxed text-white/90 text-xs font-light">
                        FormSubmit has dispatched a verification email titled <strong className="text-amber-300">"Action Required: Activate Form"</strong> to <strong className="text-white">vishnuradhakrishnan2001@gmail.com</strong>.
                      </p>
                      <p className="leading-relaxed text-amber-200/90 text-[11px]">
                        👉 <strong>Please check your Gmail Inbox or Spam/Junk folder</strong> and click the <strong>"Activate Form"</strong> button once. From that moment forward, every visitor inquiry submitted here will land in your Gmail inbox immediately!
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-amber-500/20 space-y-2.5">
                    <p className="text-[11px] text-white/70 font-sans">
                      Send your inquiry right now via direct channels without waiting:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {submitStatus.mailToUrl && (
                        <a
                          href={submitStatus.mailToUrl}
                          className="btn-ref-solid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono cursor-pointer"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Send via Email App</span>
                        </a>
                      )}
                      {submitStatus.whatsappUrl && (
                        <a
                          href={submitStatus.whatsappUrl}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-black font-bold text-xs font-mono cursor-pointer transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Send via WhatsApp (+91 7306178971)</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (submitStatus.rawMessage) {
                            navigator.clipboard.writeText(submitStatus.rawMessage);
                            setCopiedInquiry(true);
                            setTimeout(() => setCopiedInquiry(false), 2500);
                          }
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono cursor-pointer transition-all"
                      >
                        {copiedInquiry ? <Check className="w-3.5 h-3.5 text-[#82a43a]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedInquiry ? 'Copied to Clipboard' : 'Copy Inquiry Text'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {submitStatus.status === 'fallback' && (
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/20 space-y-4 text-xs font-mono">
                  <div className="flex items-start gap-2.5 text-yellow-400">
                    <Send className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="leading-relaxed text-white/90">{submitStatus.message}</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {submitStatus.mailToUrl && (
                      <a
                        href={submitStatus.mailToUrl}
                        className="btn-ref-solid inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    {submitStatus.whatsappUrl && (
                      <a
                        href={submitStatus.whatsappUrl}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-black font-bold text-xs font-mono cursor-pointer transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp (+91 7306178971)</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (submitStatus.rawMessage) {
                          navigator.clipboard.writeText(submitStatus.rawMessage);
                          setCopiedInquiry(true);
                          setTimeout(() => setCopiedInquiry(false), 2500);
                        }
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono cursor-pointer transition-all"
                    >
                      {copiedInquiry ? <Check className="w-3.5 h-3.5 text-[#82a43a]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedInquiry ? 'Copied to Clipboard' : 'Copy Inquiry Text'}</span>
                    </button>
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="btn-ref-solid w-full mt-4 flex items-center justify-center gap-3 text-xs tracking-[0.3em] glow-on-hover rounded-xl cursor-pointer"
              >
                {isSubmitting ? 'Transmitting...' : 'Dispatch Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl">
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                <div className="flex justify-between items-center w-full">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Official Email</span>
                  <Mail className="w-4 h-4 text-[#82a43a]" />
                </div>
                <a href="mailto:vishnuradhakrishnan2001@gmail.com" className="text-xs sm:text-sm font-bold text-white hover:text-[#82a43a] transition-colors break-all">
                  vishnuradhakrishnan2001@gmail.com
                </a>
                <button
                  onClick={copyEmailToClipboard}
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#82a43a] hover:underline cursor-pointer pt-1"
                >
                  {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? 'Copied to clipboard' : 'Click to copy email'}</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                <div className="flex justify-between items-center w-full">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Direct Phone</span>
                  <Phone className="w-4 h-4 text-[#82a43a]" />
                </div>
                <a href="tel:7306178971" className="text-sm font-bold text-white hover:text-[#82a43a] transition-colors">
                  +91 7306178971
                </a>
                <p className="text-[10px] font-mono text-white/40">Voice & WhatsApp Available</p>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col justify-between items-start text-left space-y-2">
                <div className="flex justify-between items-center w-full">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">Geographic Base</span>
                  <MapPin className="w-4 h-4 text-[#82a43a]" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-white">
                  Bengaluru & Palakkad
                </p>
                <p className="text-[10px] font-mono text-white/40">Karnataka & Kerala, India</p>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="py-16 px-4 sm:px-8 border-t border-white/10 text-center space-y-6 relative z-10 bg-black">
        <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.5em] text-white/40">
          VISHNU RADHAKRISHNAN • BENGALURU & PALAKKAD • SOFTWARE ENGINEER & PATENT HOLDER
        </p>
        
        <div className="flex justify-center gap-4">
          <a 
            href="https://github.com/VISHNUVRK2001" 
            aria-label="GitHub"
            className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#82a43a] hover:bg-[#82a43a]/10 transition-all"
          >
            <Github className="w-5 h-5" />
          </a>
          <a 
            href="https://www.linkedin.com/in/vishnurk01/" 
            aria-label="LinkedIn"
            className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#82a43a] hover:bg-[#82a43a]/10 transition-all"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a 
            href="tel:+917306178971"
            aria-label="Phone"
            className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#82a43a] hover:bg-[#82a43a]/10 transition-all"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a 
            href="mailto:vishnuradhakrishnan2001@gmail.com"
            aria-label="Email"
            className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-white/60 hover:text-white hover:border-[#82a43a] hover:bg-[#82a43a]/10 transition-all"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 text-[9px] font-mono text-white/30">
          <span>INDIAN PATENT APPLICATION NO: {PATENT_DETAILS.appNo}</span>
          <span className="hidden sm:inline">•</span>
          <span>ICSIE'25 PROCEEDINGS ISBN: {RESEARCH_DETAILS.isbn}</span>
          <span className="hidden sm:inline">•</span>
          <span>CLAUDE CERTIFIED DEVELOPER (CCDV-F)</span>
        </div>
      </footer>

      {/* ==========================================
          MODALS / LIGHTBOXES
          ========================================== */}
      
      {/* 1. Patent PDF Modal */}
      <AnimatePresence>
        {isPatentPdfModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setIsPatentPdfModalOpen(false)}
          >
            <div 
              className="relative max-w-5xl h-[92vh] w-full bg-zinc-950 border border-[#82a43a]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 bg-black border-b border-white/10">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-mono text-[#82a43a]">OFFICIAL PATENT GAZETTE PUBLICATION</p>
                  <h3 className="text-sm sm:text-base font-black uppercase text-white truncate max-w-xl">
                    Indian Patent Application No: {PATENT_DETAILS.appNo}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PATENT_DETAILS.pdfUrl}
                    className="btn-ref-solid px-3 py-1.5 rounded-lg text-xs font-mono"
                  >
                    Open PDF
                  </a>
                  <button 
                    onClick={() => setIsPatentPdfModalOpen(false)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900 w-full h-full">
                <iframe 
                  src={`${PATENT_DETAILS.pdfUrl}#toolbar=1`} 
                  title="Patent Document Fullscreen"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Research Paper PDF Modal */}
      <AnimatePresence>
        {isResearchPdfModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setIsResearchPdfModalOpen(false)}
          >
            <div 
              className="relative max-w-5xl h-[92vh] w-full bg-zinc-950 border border-[#82a43a]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 bg-black border-b border-white/10">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-mono text-[#82a43a]">NATIONAL CONFERENCE RESEARCH PAPER</p>
                  <h3 className="text-sm sm:text-base font-black uppercase text-white truncate max-w-xl">
                    {RESEARCH_DETAILS.paperTitle}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={RESEARCH_DETAILS.paperPdfUrl}
                    className="btn-ref-solid px-3 py-1.5 rounded-lg text-xs font-mono"
                  >
                    Open PDF
                  </a>
                  <button 
                    onClick={() => setIsResearchPdfModalOpen(false)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900 w-full h-full">
                <iframe 
                  src={`${RESEARCH_DETAILS.paperPdfUrl}#toolbar=1`} 
                  title="Research Paper Fullscreen"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Certificate Zoom Modal */}
      <AnimatePresence>
        {isCertificateModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsCertificateModalOpen(false)}
          >
            <div 
              className="relative max-w-4xl max-h-[92vh] w-full bg-zinc-950 border border-[#82a43a]/50 rounded-2xl overflow-hidden p-4 sm:p-6 flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <div className="space-y-0.5">
                  <p className="text-xs font-mono text-[#82a43a]">NATIONAL CONFERENCE PRESENTATION CERTIFICATE</p>
                  <h3 className="text-sm sm:text-base font-black uppercase text-white">
                    ICSIE'25 • Karpagam Academy of Higher Education
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCertificateModalOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="my-4 flex items-center justify-center overflow-auto max-h-[75vh]">
                <img 
                  src={RESEARCH_DETAILS.certificateImgUrl} 
                  alt="Presentation Certificate Full View" 
                  className="max-h-[70vh] object-contain rounded-lg shadow-2xl"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs font-mono text-white/50">
                <span>Proceedings ISBN: {RESEARCH_DETAILS.isbn}</span>
                <span className="text-[#82a43a]">Presented: 21 March 2025</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
    </>
  );
}
