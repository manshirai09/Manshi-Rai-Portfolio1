import React, { useState, useEffect } from "react";
import { Project, Video, Stat, ContactMessage, PortfolioData, Certificate, Skill, AboutConfig, ResumeConfig, SettingsConfig, ProfileConfig, Experience, Education, Testimonial, FAQ } from "./types";
import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificatesSection from "./components/CertificatesSection";
import MotionShowcase from "./components/MotionShowcase";
import StatsSection from "./components/StatsSection";
import ContactSection from "./components/ContactSection";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import ReactHelmet from "./components/ReactHelmet";
import { Sparkles, Database, ExternalLink, RefreshCw } from "lucide-react";

// Import newly implemented visual segments
import ServicesSection from "./components/ServicesSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import TechStackSection from "./components/TechStackSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import AchievementsSection from "./components/AchievementsSection";
import HireMeModal from "./components/HireMeModal";
import BookingModal from "./components/BookingModal";
import LiveChatWidget from "./components/LiveChatWidget";
import AiAssistantWidget from "./components/AiAssistantWidget";
import { logVisitorActivity } from "./lib/analytics";

// Client-side Firebase Imports
import { db, auth, googleProvider, OperationType, handleFirestoreError } from "./lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  addDoc, 
  updateDoc, 
  query, 
  orderBy, 
  getDocFromServer
} from "firebase/firestore";

const SECTION_METADATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "Manshi Rai | Full Stack Developer & Lead Graphic Designer Portfolio",
    description: "Explore the professional portfolio of Manshi Rai, a skilled Full Stack Developer and Graphic Designer. Dive into high-vibe digital experiences, immersive UI/UX systems, responsive front-end applications, and custom branding."
  },
  about: {
    title: "About Manshi Rai | Full Stack Developer & Graphic Designer Journey",
    description: "Learn about Manshi Rai's unique blend of software engineering and visual arts. As a Full Stack Developer and Graphic Designer, Manshi crafts responsive, performant web applications with exquisite design philosophy."
  },
  skills: {
    title: "Full Stack Developer Tech Stack & Graphic Designer Toolbox | Manshi Rai",
    description: "Discover Manshi Rai's core competencies: full-stack technologies like React, Node.js, Express, and MongoDB, paired with design-side expertise in Figma, Adobe After Effects, and Adobe Creative Suite."
  },
  projects: {
    title: "Full Stack Developer Projects & Graphic Designer Showcase | Manshi Rai",
    description: "Browse Manshi Rai's featured digital portfolio projects. From custom MERN stack software applications to stunning visual identity designs, UI frameworks, and web masterworks."
  },
  motion: {
    title: "Motion Graphics, Cinematic Reels & Video Design Portfolio | Manshi Rai",
    description: "Experience high-fidelity cinematic video campaigns, kinetic typography, post-production reels, and dynamic motion graphic design solutions crafted by a professional Graphic Designer."
  },
  stats: {
    title: "Manshi Rai | Full Stack Development & Design Career Metrics",
    description: "Analyze Manshi Rai's professional stats: successful full-stack deployments, custom graphic designs completed, client satisfaction milestones, and technical achievements."
  },
  contact: {
    title: "Hire Manshi Rai | Contact Full Stack Developer & Graphic Designer",
    description: "Get in touch to collaborate on your next digital venture. Hire an expert Full Stack Developer and Graphic Designer for responsive web applications, secure CMS systems, and custom brand assets."
  },
  admin: {
    title: "CMS Administrative Control Console | Manshi Rai Admin Panel",
    description: "Secure backoffice console for the database. Access administrative configurations, live portfolio lists, project metrics, and client inquiry receipts."
  }
};

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showAdmin, setShowAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>("home");
  
  // Storage lists from DB
  const [projects, setProjects] = useState<Project[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  // Config states
  const [aboutConfig, setAboutConfig] = useState<AboutConfig | null>(null);
  const [resumeConfig, setResumeConfig] = useState<ResumeConfig | null>(null);
  const [settingsConfig, setSettingsConfig] = useState<SettingsConfig | null>(null);
  const [profileConfig, setProfileConfig] = useState<ProfileConfig | null>(null);
  const [viewsCount, setViewsCount] = useState<number>(1248);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  // Firebase Auth user states
  const [user, setUser] = useState<any>(null);
  const [isAdminUser, setIsAdminUser] = useState<boolean>(false);

  // Hire Me and Appointment Booking Modal states
  const [isHireMeOpen, setIsHireMeOpen] = useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);

  // Intersection Observer scroll spy system for SEO Section tracking
  useEffect(() => {
    if (showAdmin) {
      setActiveSection("admin");
      return;
    }

    const sections = ["home", "about", "skills", "projects", "motion", "stats", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // Trigger when section occupies the mid-viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [showAdmin]);


  // Sync dark class on mount and theme modification
  useEffect(() => {
    // Check localStorage
    const savedTheme = localStorage.getItem("manshi-theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
    // Register visitor page view
    logVisitorActivity({ type: "page_view" });
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("manshi-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("manshi-theme", "light");
    }
  }, [darkMode]);

  // Read portfolio details on mount
  useEffect(() => {
    // Auth state observer listener
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.email === "raiisahab009@gmail.com" && currentUser.emailVerified) {
        setIsAdminUser(true);
      } else {
        setIsAdminUser(false);
      }
    });

    // Test Firestore cloud connection on startup (as mandated)
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, "test", "connection"));
        console.log("Firebase Connection verified successfully.");
      } catch (error) {
        if (error instanceof Error && error.message.includes("offline")) {
          console.error("Please check your Firebase configuration or network status.", error);
        }
      }
    }
    testConnection();

    return () => unsubscribeAuth();
  }, []);

  // Real-time Firestore synchronizer streams
  useEffect(() => {
    setLoading(true);

    const unsubProjects = onSnapshot(collection(db, "projects"), (snapshot) => {
      const plist: Project[] = [];
      snapshot.forEach((doc) => {
        plist.push({ id: doc.id, ...doc.data() } as Project);
      });
      plist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setProjects(plist);
      setLoading(false);
    }, (error) => {
      console.warn("Portfolio Project snapshot update denied.", error);
      setLoading(false);
    });

    const unsubVideos = onSnapshot(collection(db, "videos"), (snapshot) => {
      const vlist: Video[] = [];
      snapshot.forEach((doc) => {
        vlist.push({ id: doc.id, ...doc.data() } as Video);
      });
      vlist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setVideos(vlist);
    }, (error) => {
      console.warn("Portfolio Video snapshot update denied.", error);
    });

    const unsubStats = onSnapshot(collection(db, "stats"), (snapshot) => {
      const slist: Stat[] = [];
      snapshot.forEach((doc) => {
        slist.push({ id: doc.id, ...doc.data() } as Stat);
      });
      if (slist.length > 0) {
        slist.sort((a, b) => a.id.localeCompare(b.id));
        setStats(slist);
      }
    }, (error) => {
      console.warn("Portfolio Stats snapshot update denied.", error);
    });

    const unsubCertificates = onSnapshot(collection(db, "certificates"), (snapshot) => {
      const clist: Certificate[] = [];
      snapshot.forEach((doc) => {
        clist.push({ id: doc.id, ...doc.data() } as Certificate);
      });
      clist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setCertificates(clist);
    }, (error) => {
      console.warn("Portfolio Certificates snapshot update denied.", error);
    });

    const unsubSkills = onSnapshot(collection(db, "skills"), (snapshot) => {
      const sklist: Skill[] = [];
      snapshot.forEach((doc) => {
        sklist.push({ id: doc.id, ...doc.data() } as Skill);
      });
      sklist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setSkills(sklist);
    }, (error) => {
      console.warn("Portfolio Skills snapshot update denied.", error);
    });

    const unsubExperiences = onSnapshot(collection(db, "experiences"), (snapshot) => {
      const elist: Experience[] = [];
      snapshot.forEach((doc) => {
        elist.push({ id: doc.id, ...doc.data() } as Experience);
      });
      elist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setExperiences(elist);
    }, (error) => {
      console.warn("Portfolio Experience snapshot update denied.", error);
    });

    const unsubEducation = onSnapshot(collection(db, "education"), (snapshot) => {
      const edlist: Education[] = [];
      snapshot.forEach((doc) => {
        edlist.push({ id: doc.id, ...doc.data() } as Education);
      });
      edlist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setEducation(edlist);
    }, (error) => {
      console.warn("Portfolio Education snapshot update denied.", error);
    });

    const unsubTestimonials = onSnapshot(collection(db, "testimonials"), (snapshot) => {
      const tlist: Testimonial[] = [];
      snapshot.forEach((doc) => {
        tlist.push({ id: doc.id, ...doc.data() } as Testimonial);
      });
      tlist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setTestimonials(tlist);
    }, (error) => {
      console.warn("Portfolio Testimonials snapshot update denied.", error);
    });

    const unsubFaqs = onSnapshot(collection(db, "faqs"), (snapshot) => {
      const flist: FAQ[] = [];
      snapshot.forEach((doc) => {
        flist.push({ id: doc.id, ...doc.data() } as FAQ);
      });
      flist.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setFaqs(flist);
    }, (error) => {
      console.warn("Portfolio FAQs snapshot update denied.", error);
    });

    const unsubConfigs = onSnapshot(collection(db, "configs"), (snapshot) => {
      snapshot.forEach((doc) => {
        const id = doc.id;
        const data = doc.data();
        if (id === "about") setAboutConfig(data as AboutConfig);
        else if (id === "resume") setResumeConfig(data as ResumeConfig);
        else if (id === "settings") setSettingsConfig(data as SettingsConfig);
        else if (id === "profile") setProfileConfig(data as ProfileConfig);
        else if (id === "views") setViewsCount(data.count || 1248);
        else if (id === "metadata") setLastUpdated(data.lastUpdated || "");
      });
    }, (error) => {
      console.warn("Portfolio Configs snapshot update denied.", error);
    });

    // Visitor views counter incrementer
    if (!sessionStorage.getItem("portfolio_view_logged")) {
      sessionStorage.setItem("portfolio_view_logged", "true");
      const viewsRef = doc(db, "configs", "views");
      onSnapshot(viewsRef, (docSnap) => {
        if (docSnap.exists()) {
          const currentCount = docSnap.data().count || 1248;
          setDoc(viewsRef, { count: currentCount + 1 }, { merge: true }).catch(() => {});
        } else {
          setDoc(viewsRef, { count: 1249 }, { merge: true }).catch(() => {});
        }
      });
    }

    return () => {
      unsubProjects();
      unsubVideos();
      unsubStats();
      unsubCertificates();
      unsubSkills();
      unsubConfigs();
      unsubExperiences();
      unsubEducation();
      unsubTestimonials();
      unsubFaqs();
    };
  }, []);

  // Contacts listener details (Strict security boundary - only allowed for admin)
  useEffect(() => {
    if (!isAdminUser) {
      setContacts([]);
      return;
    }

    const unsubContacts = onSnapshot(collection(db, "contacts"), (snapshot) => {
      const clist: ContactMessage[] = [];
      snapshot.forEach((doc) => {
        clist.push({ id: doc.id, ...doc.data() } as ContactMessage);
      });
      clist.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setContacts(clist);
    }, (error) => {
      console.error("Contacts list stream error:", error);
    });

    return () => {
      unsubContacts();
    };
  }, [isAdminUser]);

  // Seeding trigger: if Firestore lists are empty and we are authenticated as Admin, seed them immediately!
  useEffect(() => {
    if (isAdminUser && !loading) {
      if (projects.length === 0 || certificates.length === 0 || skills.length === 0 || !aboutConfig) {
        seedDatabase();
      } else {
        const hasDev = projects.some((p) => p.category === "Development Work" || p.category === "MERN Stack");
        if (!hasDev) {
          console.log("No development projects found in Firestore. Auto-seeding MERN stack masterworks...");
          seedDatabase();
        }
      }
    }
  }, [isAdminUser, projects.length, certificates.length, skills.length, aboutConfig, loading]);

  // Auto-deleter to remove requested development projects (dev-1, dev-2, dev-3) if present in Firestore
  useEffect(() => {
    if (isAdminUser && projects.length > 0) {
      const idsToDelete = ["dev-1", "dev-2", "dev-3"];
      idsToDelete.forEach(async (id) => {
        const found = projects.some((p) => p.id === id);
        if (found) {
          console.log(`Auto-deleting project ${id} per user request...`);
          try {
            await deleteDoc(doc(db, "projects", id));
          } catch (err) {
            console.error(`Error deleting project ${id}:`, err);
          }
        }
      });
    }
  }, [isAdminUser, projects]);

  const seedDatabase = async () => {
    try {
      console.log("Seeding Firestore databases with high-vibe portfolio assets...");
      const res = await fetch("/api/portfolio");
      if (!res.ok) return;
      const localData: PortfolioData = await res.json();

      if (localData.projects && localData.projects.length > 0) {
        for (const proj of localData.projects) {
          await setDoc(doc(db, "projects", proj.id), {
            id: proj.id,
            title: proj.title,
            category: proj.category,
            description: proj.description,
            image: proj.image,
            tags: proj.tags,
            isCustom: proj.isCustom ?? false,
            url: proj.url ?? "",
            github: proj.github ?? ""
          });
        }
      }

      if (localData.videos && localData.videos.length > 0) {
        for (const vid of localData.videos) {
          await setDoc(doc(db, "videos", vid.id), {
            id: vid.id,
            title: vid.title,
            url: vid.url,
            duration: vid.duration,
            thumbnail: vid.thumbnail,
            isCustom: vid.isCustom ?? false
          });
        }
      }

      if (localData.stats && localData.stats.length > 0) {
        for (const st of localData.stats) {
          await setDoc(doc(db, "stats", st.id), {
            id: st.id,
            label: st.label,
            value: st.value
          });
        }
      }

      // Seed default certificates
      const defaultCerts: Certificate[] = [
        {
          id: "cert-1",
          title: "Advanced React Developer Certification",
          issuer: "Meta",
          issueDate: "December 2025",
          expiryDate: "Never Expires",
          credentialId: "META-ADV-REACT-88219",
          skills: ["React.js", "State Management", "Redux Toolkit", "REST APIs", "Performance Optimization"],
          description: "Comprehensive training on building single-page web applications using advanced React methodologies, deep hook manipulation, routing optimization, and high-performance server-side patterns.",
          image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
          pdf: "/uploads/sample-certificate.pdf",
          driveLink: "https://drive.google.com/drive/folders/sample",
          verificationLink: "https://coursera.org/verify/meta-react",
          displayOrder: 1,
          featured: true,
          status: "published"
        },
        {
          id: "cert-2",
          title: "Visual Systems & Brand Strategy Masterclass",
          issuer: "California Institute of the Arts",
          issueDate: "March 2026",
          expiryDate: "Never Expires",
          credentialId: "CALARTS-VIS-BRAND-9921",
          skills: ["Graphic Design", "Branding Systems", "Typography Pairing", "Vector Graphics", "Creative Direction"],
          description: "Advanced curriculum focused on graphic identity platforms, modular design systems, typographic grids, visual culture integration, and modern creative brand direction.",
          image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
          pdf: "/uploads/sample-certificate.pdf",
          driveLink: "https://drive.google.com/drive/folders/sample",
          verificationLink: "https://coursera.org/verify/calarts-design",
          displayOrder: 2,
          featured: true,
          status: "published"
        }
      ];

      for (const cert of defaultCerts) {
        await setDoc(doc(db, "certificates", cert.id), cert);
      }

      // Seed default skills
      console.log("Auto-seeding competency skills & progress bar proficiencies...");
      const defaultSkillsList: Skill[] = [
        // Competencies (Development)
        { id: "sk-dev-1", name: "HTML5", category: "development", displayOrder: 1 },
        { id: "sk-dev-2", name: "CSS3", category: "development", displayOrder: 2 },
        { id: "sk-dev-3", name: "JavaScript", category: "development", displayOrder: 3 },
        { id: "sk-dev-4", name: "React.js", category: "development", displayOrder: 4 },
        { id: "sk-dev-5", name: "Node.js", category: "development", displayOrder: 5 },
        { id: "sk-dev-6", name: "Express.js", category: "development", displayOrder: 6 },
        { id: "sk-dev-7", name: "MongoDB", category: "development", displayOrder: 7 },
        { id: "sk-dev-8", name: "REST APIs", category: "development", displayOrder: 8 },
        { id: "sk-dev-9", name: "JWT Auth", category: "development", displayOrder: 9 },
        { id: "sk-dev-10", name: "Firebase", category: "development", displayOrder: 10 },
        { id: "sk-dev-11", name: "Git", category: "development", displayOrder: 11 },
        { id: "sk-dev-12", name: "GitHub", category: "development", displayOrder: 12 },
        { id: "sk-dev-13", name: "Postman", category: "development", displayOrder: 13 },
        // Competencies (Design)
        { id: "sk-design-1", name: "Figma", category: "design", displayOrder: 1 },
        { id: "sk-design-2", name: "Photoshop", category: "design", displayOrder: 2 },
        { id: "sk-design-3", name: "Illustrator", category: "design", displayOrder: 3 },
        { id: "sk-design-4", name: "Canva", category: "design", displayOrder: 4 },
        { id: "sk-design-5", name: "UI/UX Design", category: "design", displayOrder: 5 },
        { id: "sk-design-6", name: "Branding", category: "design", displayOrder: 6 },
        // Tools (Development Tools)
        { id: "tool-dev-1", name: "VS Code", category: "tools", color: "#007ACC", displayOrder: 1, tags: ["dev"] },
        { id: "tool-dev-2", name: "Git", category: "tools", color: "#F05032", displayOrder: 2, tags: ["dev"] },
        { id: "tool-dev-3", name: "GitHub", category: "tools", color: "#181717", displayOrder: 3, tags: ["dev"] },
        { id: "tool-dev-4", name: "Postman", category: "tools", color: "#FF6C37", displayOrder: 4, tags: ["dev"] },
        { id: "tool-dev-5", name: "MongoDB Compass", category: "tools", color: "#47A248", displayOrder: 5, tags: ["dev"] },
        { id: "tool-dev-6", name: "Firebase Console", category: "tools", color: "#FFCA28", displayOrder: 6, tags: ["dev"] },
        // Tools (Design Tools)
        { id: "tool-design-1", name: "Figma", category: "tools", color: "#F24E1E", displayOrder: 7, tags: ["design"] },
        { id: "tool-design-2", name: "Photoshop", category: "tools", color: "#31A8FF", displayOrder: 8, tags: ["design"] },
        { id: "tool-design-3", name: "Illustrator", category: "tools", color: "#FF9A00", displayOrder: 9, tags: ["design"] },
        { id: "tool-design-4", name: "Canva", category: "tools", color: "#00C4CC", displayOrder: 10, tags: ["design"] },
        // Progress Bars (Proficiency bars)
        { id: "prog-1", name: "Frontend Development", category: "progress", percentage: 92, color: "from-purple-400 to-pink-400", displayOrder: 1 },
        { id: "prog-2", name: "Backend Development", category: "progress", percentage: 88, color: "from-pink-400 to-rose-400", displayOrder: 2 },
        { id: "prog-3", name: "REST APIs", category: "progress", percentage: 90, color: "from-rose-400 to-peach-300", displayOrder: 3 },
        { id: "prog-4", name: "MongoDB", category: "progress", percentage: 85, color: "from-violet-400 to-purple-400", displayOrder: 4 },
        { id: "prog-5", name: "Firebase", category: "progress", percentage: 88, color: "from-indigo-400 to-pink-400", displayOrder: 5 },
        { id: "prog-6", name: "Authentication", category: "progress", percentage: 87, color: "from-purple-400 to-pink-400", displayOrder: 6 },
        { id: "prog-7", name: "Responsive UI", category: "progress", percentage: 95, color: "from-pink-400 to-rose-400", displayOrder: 7 },
        { id: "prog-8", name: "UI/UX Design", category: "progress", percentage: 85, color: "from-rose-400 to-peach-300", displayOrder: 8 },
        { id: "prog-9", name: "Git & Deployment", category: "progress", percentage: 90, color: "from-violet-400 to-purple-400", displayOrder: 9 }
      ];

      for (const sk of defaultSkillsList) {
        await setDoc(doc(db, "skills", sk.id), sk);
      }

      // Seed configurations
      console.log("Auto-seeding default config blocks...");
      await setDoc(doc(db, "configs", "about"), {
        heroTitle: "Full Stack Developer & Graphic Designer",
        heroDescription: "Full Stack Developer & Graphic Designer specializing in scalable MERN applications, responsive user interfaces, RESTful APIs, and modern digital experiences.",
        aboutDescription: "I am a Full Stack Developer who also has strong graphic design skills. Specializing in MongoDB, Express, React, and Node.js (MERN Stack) alongside custom vector graphics, UI prototyping, and motion design.",
        experienceYears: 4,
        availability: "Available for Hire",
        email: "er.manshirai@gmail.com",
        phone: "+91-7974499447",
        socials: {
          github: "https://github.com/manshirai",
          linkedin: "https://linkedin.com/in/manshirai",
          behance: "https://behance.net/manshirai",
          instagram: "https://instagram.com/manshirai"
        }
      });

      await setDoc(doc(db, "configs", "resume"), {
        resumeUrl: "https://drive.google.com/file/d/sample-resume-id/view?usp=sharing"
      });

      await setDoc(doc(db, "configs", "settings"), {
        portfolioName: "Manshi Rai Portfolio",
        seoTitle: "Manshi Rai | Full Stack Developer & Graphic Designer",
        metaDescription: "Explore the professional portfolio of Manshi Rai, a skilled Full Stack Developer and Graphic Designer.",
        faviconUrl: "",
        googleAnalyticsId: "",
        themeSettings: "dark"
      });

      await setDoc(doc(db, "configs", "profile"), {
        name: "Manshi Rai",
        email: "er.manshirai@gmail.com",
        profilePicture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
      });

      await setDoc(doc(db, "configs", "metadata"), {
        lastUpdated: new Date().toLocaleString()
      });

      console.log("Firestore successfully seeded with default portfolio assets and certificates!");
    } catch (err) {
      console.error("Seeding Error:", err);
    }
  };

  // Google Authentication signing helpers
  const handleSignInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Popup Sign-In Failed:", err);
      alert("Sign-In failed: " + String(err));
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign-Out failed:", err);
    }
  };

  const updateTimestamp = async () => {
    const timeStr = new Date().toLocaleString();
    setLastUpdated(timeStr);
    await setDoc(doc(db, "configs", "metadata"), { lastUpdated: timeStr }, { merge: true });
  };

  // Submit contact message directly to cloud Firestore database!
  const handleSubmitMessage = async (msg: { name: string; email: string; subject: string; message: string }) => {
    const contactId = `contact-${Date.now()}`;
    const newMsgObj = {
      id: contactId,
      name: msg.name,
      email: msg.email,
      subject: msg.subject || "No Subject",
      message: msg.message,
      read: false,
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, "contacts", contactId), newMsgObj);
      await updateTimestamp();
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `contacts/${contactId}`);
      return false;
    }
  };

  // Mark message as Read
  const handleMarkAsRead = async (id: string) => {
    try {
      await updateDoc(doc(db, "contacts", id), { read: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `contacts/${id}`);
    }
  };

  // Delete message record in admin console
  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, "contacts", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `contacts/${id}`);
    }
  };

  // Save / Edit project record
  const handleSaveProject = async (proj: Project) => {
    try {
      await setDoc(doc(db, "projects", proj.id), {
        ...proj,
        isCustom: proj.isCustom ?? true
      });
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `projects/${proj.id}`);
    }
  };

  // Post new project to database files
  const handleAddProject = async (newProj: { title: string; category: string; description: string; image: string; tags: string[]; url?: string; github?: string }) => {
    const projId = `proj-${Date.now()}`;
    const payload = {
      id: projId,
      title: newProj.title,
      category: newProj.category,
      description: newProj.description,
      image: newProj.image || "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: Array.isArray(newProj.tags) ? newProj.tags : [newProj.category, "Custom DB"],
      isCustom: true,
      url: newProj.url || "",
      github: newProj.github || "",
      displayOrder: projects.length + 1
    };
    try {
      await setDoc(doc(db, "projects", projId), payload);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${projId}`);
    }
  };

  // Remove project record
  const handleDeleteProject = async (id: string) => {
    try {
      await deleteDoc(doc(db, "projects", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  };

  // Save / Edit Video
  const handleSaveVideo = async (vid: Video) => {
    try {
      await setDoc(doc(db, "videos", vid.id), {
        ...vid,
        isCustom: vid.isCustom ?? true
      });
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `videos/${vid.id}`);
    }
  };

  // Post new motion graphic reel
  const handleAddVideo = async (newVid: { title: string; url: string; duration: string; thumbnail: string }) => {
    const vidId = `vid-${Date.now()}`;
    const payload = {
      id: vidId,
      title: newVid.title,
      url: newVid.url || "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-31742-large.mp4",
      duration: newVid.duration || "1:00",
      thumbnail: newVid.thumbnail || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
      isCustom: true,
      displayOrder: videos.length + 1
    };
    try {
      await setDoc(doc(db, "videos", vidId), payload);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `videos/${vidId}`);
    }
  };

  // Remove video record from backend files
  const handleDeleteVideo = async (id: string) => {
    try {
      await deleteDoc(doc(db, "videos", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `videos/${id}`);
    }
  };

  // Add or Update Certificate
  const handleSaveCertificate = async (cert: Certificate) => {
    try {
      await setDoc(doc(db, "certificates", cert.id), cert);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `certificates/${cert.id}`);
    }
  };

  // Delete Certificate
  const handleDeleteCertificate = async (id: string) => {
    try {
      await deleteDoc(doc(db, "certificates", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `certificates/${id}`);
    }
  };

  // Save / Update Skill
  const handleSaveSkill = async (skill: Skill) => {
    try {
      await setDoc(doc(db, "skills", skill.id), skill);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `skills/${skill.id}`);
    }
  };

  // Delete Skill
  const handleDeleteSkill = async (id: string) => {
    try {
      await deleteDoc(doc(db, "skills", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `skills/${id}`);
    }
  };

  // Experience timeline handlers
  const handleSaveExperience = async (exp: Experience) => {
    try {
      await setDoc(doc(db, "experiences", exp.id), exp);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `experiences/${exp.id}`);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    try {
      await deleteDoc(doc(db, "experiences", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `experiences/${id}`);
    }
  };

  // Education handlers
  const handleSaveEducation = async (edu: Education) => {
    try {
      await setDoc(doc(db, "education", edu.id), edu);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `education/${edu.id}`);
    }
  };

  const handleDeleteEducation = async (id: string) => {
    try {
      await deleteDoc(doc(db, "education", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `education/${id}`);
    }
  };

  // Testimonials handlers
  const handleSaveTestimonial = async (test: Testimonial) => {
    try {
      await setDoc(doc(db, "testimonials", test.id), test);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `testimonials/${test.id}`);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, "testimonials", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
    }
  };

  // FAQ handlers
  const handleSaveFAQ = async (faq: FAQ) => {
    try {
      await setDoc(doc(db, "faqs", faq.id), faq);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `faqs/${faq.id}`);
    }
  };

  const handleDeleteFAQ = async (id: string) => {
    try {
      await deleteDoc(doc(db, "faqs", id));
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `faqs/${id}`);
    }
  };

  // Config savers
  const handleSaveAbout = async (cfg: AboutConfig) => {
    try {
      await setDoc(doc(db, "configs", "about"), cfg);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "configs/about");
    }
  };

  const handleSaveResume = async (cfg: ResumeConfig) => {
    try {
      await setDoc(doc(db, "configs", "resume"), cfg);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "configs/resume");
    }
  };

  const handleSaveSettings = async (cfg: SettingsConfig) => {
    try {
      await setDoc(doc(db, "configs", "settings"), cfg);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "configs/settings");
    }
  };

  const handleSaveProfile = async (cfg: ProfileConfig) => {
    try {
      await setDoc(doc(db, "configs", "profile"), cfg);
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "configs/profile");
    }
  };

  // Update Stats values in file database
  const handleUpdateStats = async (newStats: Stat[]) => {
    try {
      for (const st of newStats) {
        await setDoc(doc(db, "stats", st.id), {
          id: st.id,
          label: st.label,
          value: st.value
        });
      }
      await updateTimestamp();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, "stats");
    }
  };

  // Quick helper to scroll to sections from CTA
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300 ${
        darkMode ? "bg-slate-950 text-white" : "bg-purple-50/50 text-slate-800"
      }`}>
        <div className="relative flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-solid border-purple-200 border-t-purple-600 animate-spin" />
          <h1 className="font-serif font-bold text-lg tracking-wide text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-400 to-amber-400">
            Fetching Manshi's Creative DB...
          </h1>
          <p className="text-xs font-serif italic text-purple-400">Loading custom fullstack portfolio container</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? "gradient-bg-dark text-purple-100" : "gradient-bg-light text-slate-800"}`}>
      
      {/* Dynamic SEO metadata document title and meta description */}
      <ReactHelmet
        title={SECTION_METADATA[activeSection]?.title || SECTION_METADATA.home.title}
        description={SECTION_METADATA[activeSection]?.description || SECTION_METADATA.home.description}
      />

      {/* Dynamic Header Navbar with controls */}
      <Navbar
        resumeConfig={resumeConfig}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showAdmin={showAdmin}
        setShowAdmin={setShowAdmin}
        onHireMeClick={() => setIsHireMeOpen(true)}
        onBookingClick={() => setIsBookingOpen(true)}
      />

      {/* Main Container Views Wrapper */}
      <main className="w-full relative">
        {showAdmin ? (
          /* Secret CMS Database Control Panel View */
          <AdminDashboard
            projects={projects}
            videos={videos}
            stats={stats}
            contacts={contacts}
            certificates={certificates}
            skills={skills}
            experiences={experiences}
            education={education}
            testimonials={testimonials}
            faqs={faqs}
            aboutConfig={aboutConfig}
            resumeConfig={resumeConfig}
            settingsConfig={settingsConfig}
            profileConfig={profileConfig}
            viewsCount={viewsCount}
            lastUpdated={lastUpdated}
            darkMode={darkMode}
            onDeleteMessage={handleDeleteMessage}
            onUpdateStats={handleUpdateStats}
            onSaveProject={handleSaveProject}
            onDeleteProject={handleDeleteProject}
            onSaveVideo={handleSaveVideo}
            onDeleteVideo={handleDeleteVideo}
            onSaveCertificate={handleSaveCertificate}
            onDeleteCertificate={handleDeleteCertificate}
            onSaveSkill={handleSaveSkill}
            onDeleteSkill={handleDeleteSkill}
            onSaveExperience={handleSaveExperience}
            onDeleteExperience={handleDeleteExperience}
            onSaveEducation={handleSaveEducation}
            onDeleteEducation={handleDeleteEducation}
            onSaveTestimonial={handleSaveTestimonial}
            onDeleteTestimonial={handleDeleteTestimonial}
            onSaveFAQ={handleSaveFAQ}
            onDeleteFAQ={handleDeleteFAQ}
            onSaveAbout={handleSaveAbout}
            onSaveResume={handleSaveResume}
            onSaveSettings={handleSaveSettings}
            onSaveProfile={handleSaveProfile}
            onMarkAsRead={handleMarkAsRead}
            user={user}
            isAdminUser={isAdminUser}
            onSignInWithGoogle={handleSignInWithGoogle}
            onSignOut={handleSignOut}
          />
        ) : (
          /* High-Fidelity Portfolio Main Award Website */
          <>
            <HeroSection
              aboutConfig={aboutConfig}
              resumeConfig={resumeConfig}
              darkMode={darkMode}
              onViewWork={() => scrollToSection("projects")}
              onLetTalk={() => scrollToSection("contact")}
              onHireMeClick={() => setIsHireMeOpen(true)}
              onBookingClick={() => setIsBookingOpen(true)}
            />
            
            <AboutSection aboutConfig={aboutConfig} darkMode={darkMode} />

            <ServicesSection darkMode={darkMode} />
            
            <TechStackSection skills={skills} darkMode={darkMode} />
            
            <ExperienceSection experiences={experiences} darkMode={darkMode} />

            <EducationSection education={education} darkMode={darkMode} />

            <AchievementsSection 
              projectsCount={projects.length}
              certificatesCount={certificates.length}
              skillsCount={skills.length}
              viewsCount={viewsCount}
              darkMode={darkMode}
            />
            
            <ProjectsSection
              projects={projects}
              darkMode={darkMode}
              onAddProject={handleAddProject}
              onDeleteProject={handleDeleteProject}
            />

            <CertificatesSection
              certificates={certificates}
              darkMode={darkMode}
            />
            
            <MotionShowcase
              videos={videos}
              darkMode={darkMode}
              onAddVideo={handleAddVideo}
              onDeleteVideo={handleDeleteVideo}
            />

            <TestimonialsSection testimonials={testimonials} darkMode={darkMode} />
            
            <StatsSection stats={stats} darkMode={darkMode} />

            <FAQSection faqs={faqs} darkMode={darkMode} />
            
            <ContactSection
              aboutConfig={aboutConfig}
              darkMode={darkMode}
              onSubmitMessage={handleSubmitMessage}
            />
          </>
        )}
      </main>

      {/* Elegant minimalist credit footer */}
      <Footer aboutConfig={aboutConfig} darkMode={darkMode} />

      {/* Floating Shortcut Quick-Button to DB backoffice when on Live Portfolio */}
      <motion.button
        id="floating-db-puck"
        onClick={() => setShowAdmin(!showAdmin)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-linear-to-r from-purple-500 via-pink-400 to-amber-400 text-white shadow-xl cursor-pointer group flex items-center gap-2"
        title="Explore Cloud Database Panel"
        whileHover={{ 
          scale: 1.08, 
          y: -4, 
          boxShadow: darkMode 
            ? "0 20px 25px -5px rgba(168, 85, 247, 0.45), 0 8px 10px -6px rgba(168, 85, 247, 0.45)" 
            : "0 20px 25px -5px rgba(236, 72, 153, 0.35), 0 8px 10px -6px rgba(236, 72, 153, 0.35)"
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <Database className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-bold leading-none hidden md:inline">
          {showAdmin ? "Return to Portfolio" : "Backend DB Console"}
        </span>
      </motion.button>

      {/* Hire Me System Modal */}
      <HireMeModal
        isOpen={isHireMeOpen}
        onClose={() => setIsHireMeOpen(false)}
        darkMode={darkMode}
      />

      {/* Appointment & Meeting Booking System Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        darkMode={darkMode}
      />

      {/* WhatsApp & Email Floating Contacts widget */}
      <LiveChatWidget darkMode={darkMode} />

      {/* AI Grounded Portfolio Agent Support Widget */}
      <AiAssistantWidget darkMode={darkMode} />
    </div>
  );
}
