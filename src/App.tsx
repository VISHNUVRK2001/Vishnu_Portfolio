import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  Menu, 
  X, 
  BarChart3, 
  Send,
  Terminal,
  ExternalLink,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// --- Types & Data ---

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

const PROJECTS = [
  {
    title: 'Research Collab',
    description: 'A professional collaboration platform designed for academic and corporate research teams to synchronize data and insights.',
    tech: ['MERN Stack', 'Socket.io', 'Redis'],
    logo: 'RC',
    logoBg: '#82a43a',
    role: 'Full Stack Developer',
    liveUrl: null
  },
  {
    title: 'Pawmart',
    description: 'High-performance e-commerce engine for pet supplies featuring real-time inventory tracking and seamless checkout flows.',
    tech: ['React', 'Node.js', 'Stripe', 'MongoDB'],
    logo: 'PM',
    logoBg: '#ffffff',
    role: 'Lead Developer',
    liveUrl: 'https://pawmart-store-swart.vercel.app/'
  }
];

// --- Components ---

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-50 p-4 rounded-full bg-[#82a43a] text-white transition-all shadow-2xl hover:scale-110 active:scale-95"
        >
          <ChevronRight className="w-6 h-6 -rotate-90" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Nav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Works', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Inquiry', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-6 lg:p-10">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <a href="#" className="text-xl font-black uppercase tracking-tighter text-white mix-blend-difference">
          VISHNU<span className="text-[#82a43a] font-light">.</span>RK
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50 hover:text-white transition-all underline-offset-8 hover:underline"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white mix-blend-difference"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-0 left-0 right-0 bottom-0 min-h-screen bg-black z-50 p-10 flex flex-col items-center justify-center space-y-12"
          >
             <button 
              className="absolute top-10 right-10 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-4xl font-black uppercase tracking-tighter"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactForm) => {
    try {
      // Using Web3Forms - A reliable free service for contact forms
      const formData = new FormData();
      formData.append("access_key", "027d6567-af28-4ae7-89ce-c897e4111cc5"); // This is a public access key
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("message", data.message);
      formData.append("subject", "New Portfolio Inquiry from " + data.name);
      formData.append("from_name", "Portfolio Visitor");
      formData.append("to_email", "vishnuradhakrishnan2001@gmail.com");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();
      if (result.success) {
        alert('Enquiry sent successfully to Vishnu! I will get back to you soon.');
        reset();
      } else {
        throw new Error('Web3Forms error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to send inquiry. Please try again or email me directly.');
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#82a43a] selection:text-black">
      <ScrollToTop />
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-[#82a43a] z-[110] origin-left" style={{ scaleX }} />

      <Nav />

      <main>
        {/* --- HERO SECTION --- */}
        <section id="home" className="min-h-screen flex flex-col lg:flex-row relative">
          {/* Content (Left) */}
          <div className="w-full lg:w-3/5 p-6 md:p-20 lg:p-32 flex flex-col justify-center min-h-[50vh] lg:min-h-screen">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4 md:space-y-8"
            >
              <h1 className="text-white text-4xl sm:text-5xl md:text-7xl lg:text-[100px] leading-[0.95] font-black uppercase tracking-tighter">
                Hi, I am <br />
                <span className="text-[#82a43a]">Vishnu RK.</span>
              </h1>
              <p className="text-base md:text-2xl text-white/60 font-light max-w-xl leading-relaxed">
                I am a Software Engineer at LTM Bangalore. I know full-stack development and how to turn data into insights.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-4">
                <a href="#about" className="btn-ref-outline flex items-center justify-center gap-3 py-3 md:py-4">
                  Show Profile
                </a>
                <a href="#work" className="btn-ref-solid flex items-center justify-center gap-3 glow-on-hover px-10 md:px-12 py-3 md:py-4">
                  Know More
                </a>
              </div>

              <div className="pt-6 md:pt-12 flex flex-wrap gap-6 md:gap-8 border-t border-white/5 mt-8">
                <div className="space-y-1">
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Current_Role</p>
                  <p className="text-xs md:text-sm font-bold uppercase underline underline-offset-4 decoration-[#82a43a]/30">Software Engineer @ LTM</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Location</p>
                  <p className="text-xs md:text-sm font-bold uppercase underline underline-offset-4 decoration-[#82a43a]/30">Bangalore, IN</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* User Photo (Right) */}
          <div className="w-full lg:w-2/5 h-[50vh] sm:h-[60vh] lg:h-screen lg:sticky lg:top-0 order-first lg:order-last bg-zinc-950 overflow-hidden group border-b lg:border-l border-white/5">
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
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>
        </section>

        {/* --- PROJECTS --- */}
        <section id="work" className="py-32 px-8 border-b border-white/5">
          <div className="max-w-screen-2xl mx-auto space-y-24">
             <div className="flex flex-col md:flex-row justify-between items-end gap-8">
               <div className="space-y-2">
                 <p className="text-xs font-black uppercase tracking-widest text-[#82a43a]">01 / Engineering</p>
                 <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white opacity-10 leading-none">Systems</h2>
                 <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white -mt-12 md:-mt-24 relative z-10">Selected Works</h3>
               </div>
               <p className="max-w-xs text-sm text-white/30 font-medium italic">/ Professional Grade Software Solutions</p>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
               {PROJECTS.map((project, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ backgroundColor: 'rgba(130, 164, 58, 0.05)' }}
                   className="p-8 md:p-16 space-y-8 md:space-y-10 transition-colors bg-black group flex flex-col justify-between"
                 >
                   <div className="space-y-8 md:space-y-10">
                     <div className="flex justify-between items-start">
                       <div className="transition-transform group-hover:scale-110">
                          <div 
                            className="w-16 h-16 flex items-center justify-center rounded-xl shadow-2xl relative overflow-hidden"
                            style={{ backgroundColor: project.logoBg }}
                          >
                            <span className="text-black font-black text-2xl relative z-10">{project.logo}</span>
                            <div className="absolute inset-0 opacity-10 bg-black/20" />
                          </div>
                       </div>
                       <span className="text-[10px] font-black text-white/20 tracking-[0.5em]">{project.role}</span>
                     </div>
                     <div className="space-y-4">
                       <h4 className="text-3xl md:text-4xl font-black uppercase tracking-tighter group-hover:text-[#82a43a] transition-colors">{project.title}</h4>
                       <p className="text-white/50 leading-relaxed max-w-md font-light text-sm md:text-base">{project.description}</p>
                     </div>
                     <div className="flex flex-wrap gap-4">
                       {project.tech.map(t => (
                         <span key={t} className="text-[9px] font-black uppercase border border-white/10 px-3 py-1 text-white/30">{t}</span>
                       ))}
                     </div>
                   </div>

                   {project.liveUrl && (
                     <div className="pt-6 sm:pt-8">
                       <motion.a
                         href={project.liveUrl}
                         target="_blank"
                         rel="noopener noreferrer"
                         whileHover={{ scale: 1.03 }}
                         whileTap={{ scale: 0.97 }}
                         className="group/btn relative inline-flex items-center justify-between gap-4 w-full sm:w-auto px-6 py-4 rounded-xl bg-gradient-to-r from-[#82a43a] via-[#749633] to-[#82a43a] text-white font-black text-xs uppercase tracking-widest border border-[#a8cf4e]/60 shadow-[0_0_20px_rgba(130,164,58,0.45)] hover:shadow-[0_0_40px_rgba(130,164,58,0.85)] transition-all duration-300 overflow-hidden animate-attention-pulse cursor-pointer"
                       >
                         {/* Attention-seeking specular shimmer effect */}
                         <div className="absolute inset-0 w-2/3 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none animate-shimmer-sweep" />

                         {/* Glowing aura backdrop */}
                         <div className="absolute -inset-1 bg-gradient-to-r from-[#82a43a] to-[#99c43d] opacity-40 blur-md group-hover/btn:opacity-75 transition-opacity pointer-events-none" />

                         {/* Live Beacon */}
                         <span className="relative flex items-center gap-3 z-10">
                           <span className="relative flex h-3 w-3">
                             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" />
                             <span className="relative inline-flex rounded-full h-3 w-3 bg-white shadow-[0_0_10px_#ffffff]" />
                           </span>
                           <span className="tracking-[0.2em] drop-shadow-sm">LIVE PREVIEW AVAILABLE</span>
                         </span>

                         {/* Action Arrow */}
                         <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-lg bg-black/25 border border-white/20 group-hover/btn:bg-black/40 group-hover/btn:border-white/40 transition-colors">
                           <ExternalLink className="w-4 h-4 text-white transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                         </span>
                       </motion.a>
                     </div>
                   )}
                 </motion.div>
               ))}
             </div>
          </div>
        </section>

        {/* --- ABOUT --- */}
        <section id="about" className="py-32 px-8">
          <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">The <br /> Software <br /> Mindset</h2>
              <div className="space-y-8 text-xl text-white/60 font-light leading-relaxed max-w-xl">
                 <p>Software Engineer at LTM Bangalore. Focused on building high-scalability web applications using the MERN stack.</p>
                 <p>Verified expertise in full-stack architecture and transforming business requirements into high-performance technical assets.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 overflow-hidden rounded-xl">
               {[
                 { label: 'Qualification', val: 'Bachelor of Engineering (CSE)' },
                 { label: 'Certification', val: 'Full Stack MERN Stack' },
                 { label: 'Specialization', val: 'System Design & Data Architecture' },
                 { label: 'Career', val: 'Software Engineer @ LTM' }
               ].map(stat => (
                 <div key={stat.label} className="bg-black p-8 md:p-12 space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#82a43a] opacity-80">{stat.label}</p>
                    <p className="text-xl md:text-2xl font-black uppercase tracking-tighter leading-tight break-words">{stat.val}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* --- INQUIRY --- */}
        <section id="contact" className="py-32 px-8 bg-zinc-950">
           <div className="max-w-screen-2xl mx-auto flex flex-col items-center text-center space-y-16">
              <div className="space-y-4">
                <p className="text-xs font-black uppercase tracking-[0.5em] text-[#82a43a]">Ready For Impact?</p>
                <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-white opacity-10">Contact</h2>
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white -mt-16 md:-mt-24">Send Inquiry</h3>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-3xl space-y-8 text-left bg-black p-10 md:p-16 border border-white/5 relative">
                 <div className="absolute top-0 right-0 p-6 text-white/5 pointer-events-none">
                   <Mail className="w-32 h-32 -rotate-12" />
                 </div>
                 
                 <div className="grid md:grid-cols-2 gap-8 relative z-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/20 italic">01. Your Name</label>
                      <input {...register('name')} placeholder="Name" className="w-full bg-transparent border-b border-white/10 pb-4 outline-none focus:border-[#82a43a] transition-all" />
                      {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/20 italic">02. Email Address</label>
                      <input {...register('email')} placeholder="hello@company.com" className="w-full bg-transparent border-b border-white/10 pb-4 outline-none focus:border-[#82a43a] transition-all" />
                      {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.email.message}</p>}
                    </div>
                 </div>
                 <div className="space-y-4 relative z-10">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/20 italic">03. Project Briefing</label>
                    <textarea {...register('message')} placeholder="How can I help you?" rows={5} className="w-full bg-transparent border-b border-white/10 pb-4 outline-none focus:border-[#82a43a] transition-all resize-none" />
                    {errors.message && <p className="text-[10px] text-red-500 font-bold uppercase">{errors.message.message}</p>}
                 </div>
                 <button type="submit" disabled={isSubmitting} className="btn-ref-solid w-full mt-4 flex items-center justify-center gap-4 text-sm tracking-[0.5em] glow-on-hover">
                    {isSubmitting ? 'Transmitting...' : 'Send Message'}
                    <Send className="w-4 h-4" />
                 </button>
              </form>

              <div className="flex gap-12 pt-8">
                 <div className="space-y-2">
                    <p className="text-[10px] font-black tracking-widest uppercase text-white/20">Email_Official</p>
                    <a href="mailto:vishnuradhakrishnan2001@gmail.com" className="text-lg font-bold hover:text-[#82a43a] transition-colors underline underline-offset-8 decoration-white/10 hover:decoration-[#82a43a]">vishnuradhakrishnan2001@gmail.com</a>
                 </div>
              </div>
           </div>
        </section>
      </main>

      <footer className="py-20 px-8 border-t border-white/5 text-center space-y-6">
        <p className="text-[10px] font-black uppercase tracking-[0.8em] text-white/10">VISHNU RADHAKRISHNAN • BENGALURU • SOFTWARE ENGINEER</p>
        <div className="flex justify-center gap-8 opacity-40 hover:opacity-100 transition-opacity">
           <a href="https://github.com/VISHNUVRK2001" target="_blank" rel="noreferrer" className="hover:text-[#82a43a]"><Github /></a>
           <a href="https://www.linkedin.com/in/vishnurk01/" className="hover:text-[#82a43a]"><Linkedin /></a>
        </div>
      </footer>
    </div>
  );
}
