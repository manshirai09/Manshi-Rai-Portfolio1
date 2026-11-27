import React from "react";
import { Skill } from "../types";
import { Hammer, Monitor, Cpu, Database as DbIcon, Cloud, HelpCircle, Palette } from "lucide-react";

interface TechStackSectionProps {
  skills: Skill[];
  darkMode: boolean;
}

export default function TechStackSection({ skills, darkMode }: TechStackSectionProps) {
  // Map popular technology names to Devicon URLs
  const getTechLogoUrl = (name: string): string | null => {
    const cleanName = name.trim().toLowerCase();
    
    // Mapping of special cases
    const mappings: { [key: string]: string } = {
      react: "react/react-original.svg",
      "react.js": "react/react-original.svg",
      "reactjs": "react/react-original.svg",
      node: "nodejs/nodejs-original.svg",
      "node.js": "nodejs/nodejs-original.svg",
      nodejs: "nodejs/nodejs-original.svg",
      express: "express/express-original.svg",
      "express.js": "express/express-original.svg",
      expressjs: "express/express-original.svg",
      mongodb: "mongodb/mongodb-original.svg",
      mongo: "mongodb/mongodb-original.svg",
      firebase: "firebase/firebase-plain.svg",
      firestore: "firebase/firebase-plain.svg",
      typescript: "typescript/typescript-original.svg",
      ts: "typescript/typescript-original.svg",
      javascript: "javascript/javascript-original.svg",
      js: "javascript/javascript-original.svg",
      tailwindcss: "tailwindcss/tailwindcss-original.svg",
      tailwind: "tailwindcss/tailwindcss-original.svg",
      figma: "figma/figma-original.svg",
      adobe: "photoshop/photoshop-original.svg",
      photoshop: "photoshop/photoshop-original.svg",
      illustrator: "illustrator/illustrator-plain.svg",
      nextjs: "nextjs/nextjs-original.svg",
      "next.js": "nextjs/nextjs-original.svg",
      git: "git/git-original.svg",
      github: "github/github-original.svg",
      python: "python/python-original.svg",
      html: "html5/html5-original.svg",
      html5: "html5/html5-original.svg",
      css: "css3/css3-original.svg",
      css3: "css3/css3-original.svg",
      docker: "docker/docker-original.svg",
      aws: "amazonwebservices/amazonwebservices-original-wordmark.svg",
      gcp: "googlecloud/googlecloud-original.svg",
      googlecloud: "googlecloud/googlecloud-original.svg",
      kubernetes: "kubernetes/kubernetes-plain.svg",
      graphql: "graphql/graphql-plain.svg",
      redux: "redux/redux-original.svg",
      mysql: "mysql/mysql-original.svg",
      postgresql: "postgresql/postgresql-original.svg",
      postgres: "postgresql/postgresql-original.svg",
      sass: "sass/sass-original.svg",
      webpack: "webpack/webpack-original.svg",
      bootstrap: "bootstrap/bootstrap-original.svg",
    };

    const path = mappings[cleanName];
    if (path) {
      return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;
    }
    return null;
  };

  // Grouped list
  const groups: { [key: string]: { label: string; icon: React.ReactNode; items: Skill[] } } = {
    frontend: {
      label: "Frontend Dev",
      icon: <Monitor className="w-4 h-4 text-purple-400" />,
      items: [],
    },
    backend: {
      label: "Backend Logic",
      icon: <Cpu className="w-4 h-4 text-pink-400" />,
      items: [],
    },
    database: {
      label: "Database Systems",
      icon: <DbIcon className="w-4 h-4 text-amber-400" />,
      items: [],
    },
    cloud: {
      label: "Cloud & Devops",
      icon: <Cloud className="w-4 h-4 text-emerald-400" />,
      items: [],
    },
    tools: {
      label: "Developer Tools",
      icon: <Hammer className="w-4 h-4 text-[#FF9B71]" />,
      items: [],
    },
    design: {
      label: "Creative Design",
      icon: <Palette className="w-4 h-4 text-sky-400" />,
      items: [],
    },
  };

  // Categorize skills from Firestore
  skills.forEach((skill) => {
    const cat = skill.category.toLowerCase();
    if (groups[cat]) {
      groups[cat].items.push(skill);
    } else if (cat === "development" || cat === "progress") {
      // Fallback old categorizations intelligently
      const nameLower = skill.name.toLowerCase();
      if (nameLower.includes("react") || nameLower.includes("tailwind") || nameLower.includes("css") || nameLower.includes("html") || nameLower.includes("js") || nameLower.includes("javascript") || nameLower.includes("typescript") || nameLower.includes("frontend")) {
        groups.frontend.items.push(skill);
      } else if (nameLower.includes("node") || nameLower.includes("express") || nameLower.includes("api") || nameLower.includes("jwt") || nameLower.includes("backend")) {
        groups.backend.items.push(skill);
      } else if (nameLower.includes("mongo") || nameLower.includes("sql") || nameLower.includes("db") || nameLower.includes("database")) {
        groups.database.items.push(skill);
      } else if (nameLower.includes("firebase") || nameLower.includes("aws") || nameLower.includes("cloud") || nameLower.includes("gcp") || nameLower.includes("docker")) {
        groups.cloud.items.push(skill);
      } else {
        groups.tools.items.push(skill);
      }
    }
  });

  // Default seed technologies if groups are empty, ensuring a premium ready-to-go grid
  const seedTechs: { [key: string]: string[] } = {
    frontend: ["React.js", "TypeScript", "Tailwind CSS", "Next.js", "HTML5/CSS3"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "GraphQL"],
    database: ["MongoDB", "PostgreSQL", "Firebase Firestore", "MySQL"],
    cloud: ["Firebase Auth", "GCP Cloud Run", "AWS S3", "Docker"],
    tools: ["Git & GitHub", "Postman", "Webpack", "Vite", "npm/pnpm"],
    design: ["Figma Prototyping", "Adobe Illustrator", "Photoshop", "Brand Systems"],
  };

  // Populate empty categories with high-fidelity fallbacks
  Object.keys(groups).forEach((key) => {
    if (groups[key].items.length === 0) {
      groups[key].items = seedTechs[key].map((name, idx) => ({
        id: `seed-${key}-${idx}`,
        name,
        category: key as any,
        displayOrder: idx + 1,
      }));
    }
    // Sort items by displayOrder
    groups[key].items.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  });

  return (
    <section id="tech-stack" className="py-24 relative overflow-hidden">
      {/* Glow Rings */}
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-72 h-72 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Ecosystem
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Comprehensive Technology Stack
          </h2>
          <p className={`text-sm mt-4 max-w-xl mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            A detailed catalog of development frameworks, libraries, cloud databases, devops channels, and creative visual tools I deploy.
          </p>
        </div>

        {/* Group Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(groups).map(([key, group]) => (
            <div
              key={key}
              className={`p-6 sm:p-8 rounded-[2rem] border transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-purple-950/10 border-purple-900/20 hover:bg-purple-950/20"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/55 shadow-xs hover:shadow-md hover:bg-white"
              }`}
            >
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-purple-100/10">
                <div className={`p-2 rounded-xl ${
                  darkMode ? "bg-slate-900 border border-purple-950/40" : "bg-purple-50"
                }`}>
                  {group.icon}
                </div>
                <h3 className={`font-sans font-extrabold text-base tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                  {group.label}
                </h3>
              </div>

              {/* Technologies list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.items.map((item) => {
                  const logoUrl = getTechLogoUrl(item.name);
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border transition-all ${
                        darkMode
                          ? "bg-purple-950/20 border-purple-900/10 hover:border-purple-800/30"
                          : "bg-purple-50/50 border-purple-100/30 hover:border-[#E0D7FF] hover:bg-white"
                      }`}
                    >
                      {/* Logo Frame */}
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden shrink-0 ${
                        darkMode ? "bg-slate-950/50" : "bg-white border border-[#E0D7FF]/40"
                      }`}>
                        {logoUrl ? (
                          <img
                            src={logoUrl}
                            alt=""
                            className="w-4.5 h-4.5 object-contain"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              // If image fails, replace with first character fallback
                              (e.target as any).style.display = "none";
                              const fallback = (e.target as any).parentNode.querySelector('.fallback-txt');
                              if (fallback) fallback.style.display = "block";
                            }}
                          />
                        ) : null}
                        <span 
                          className="fallback-txt text-[10px] font-bold font-mono text-purple-400" 
                          style={{ display: logoUrl ? "none" : "block" }}
                        >
                          {item.name.substring(0, 2).toUpperCase()}
                        </span>
                      </div>

                      {/* Tech Name */}
                      <span className={`text-[11px] font-bold truncate ${darkMode ? "text-purple-300" : "text-slate-700"}`}>
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
