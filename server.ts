import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;
const DB_PATH = path.join(process.cwd(), "data", "db.json");

// Ensure the data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure local uploads directory exists
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Initial fallback db data in case db is empty or deleted
const INITIAL_DB = {
  projects: [
    {
      id: "design-1",
      title: "Metanoia - Visual Brand Architecture",
      category: "Design Work",
      description: "A holistic redesign of the corporate brand identity and visual language systems for Metanoia Art Studio. Crafted custom geometric logos, high-contrast poster guidelines, organic layout booklets, and a comprehensive brand handbook focusing on Swiss typography.",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      tags: ["Branding", "Posters", "Visual System", "Directmail"],
      isCustom: false,
      url: "https://www.figma.com/community/file/metanoia-studio-case"
    },
    {
      id: "design-2",
      title: "Bloom AI - Conversational Headless Interface",
      category: "Design Work",
      description: "High-fidelity mockups and mobile interactive design systems for Bloom AI. Features glowing ambient glassmorphism panels, soft-pastel interactive sliders, and micro-interactions optimized for responsive mobile views and smooth state gestures.",
      image: "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: ["UI/UX", "Interactive System", "Figma Design", "Mobile App"],
      isCustom: false,
      url: "https://www.figma.com/community/file/bloom-ai-design-system"
    },
    {
      id: "design-3",
      title: "Youthquake 2026 - Kinetic Typography Motion Art",
      category: "Design Work",
      description: "Dynamic kinetic poster series, branding systems, and social media collages developed for Tokyo's indie music and graphic arts festival. Uses heavy typography, high-saturation pastel patterns, and looping motion posters.",
      image: "https://images.unsplash.com/photo-1502230872242-661d775a50d2?auto=format&fit=crop&w=800&q=80",
      tags: ["Motion", "Posters", "Branding", "Art Direction"],
      isCustom: false,
      url: "https://vimeo.com/manshirai/youthquake-motion-art"
    },
    {
      id: "dev-mern-1",
      title: "DevFlow - Developer Q&A Platform",
      category: "Development Work",
      description: "A high-fidelity developer community platform featuring rich Markdown rendering, personalized dashboard feeds, custom tag recommendations, and secured voting systems built with the MERN Stack.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
      isCustom: false,
      url: "https://devflow.manshirai.com",
      github: "https://github.com/manshirai/devflow"
    },
    {
      id: "dev-mern-2",
      title: "Zenith - Aesthetic CMS Engine",
      category: "Development Work",
      description: "Minimalist headless content builder with dynamic schema creators, JWT-secured panel administration, instant REST endpoints, and nested drag-and-drop structural elements.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tags: ["React.js", "MongoDB", "Express.js", "JWT Auth"],
      isCustom: false,
      url: "https://zenith.manshirai.com",
      github: "https://github.com/manshirai/zenith-cms"
    },
    {
      id: "dev-mern-3",
      title: "AuraShop - Calm Commerce Client",
      category: "Development Work",
      description: "An immersive e-commerce portal utilizing client-side Redux store state synchronization, micro-interaction transitions, Node.js inventory validation, and Stripe checkout integration.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      tags: ["React.js", "Redux", "Node.js", "Stripe API"],
      isCustom: false,
      url: "https://aurashop.manshirai.com",
      github: "https://github.com/manshirai/aurashop"
    }
  ],
  videos: [
    {
      id: "vid-1",
      title: "Aesthetic Pastel Kinetic Typography Reel",
      url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-31742-large.mp4",
      duration: "0:45",
      thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
      isCustom: false
    },
    {
      id: "vid-2",
      title: "Fluid Glassmorphism UI Interaction Showcase",
      url: "https://assets.mixkit.co/videos/preview/mixkit-spiral-blue-and-pink-lines-shining-31804-large.mp4",
      duration: "1:15",
      thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=500&q=80",
      isCustom: false
    },
    {
      id: "vid-3",
      title: "Creative Brand Intro 3D Animated Showcase",
      url: "https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-vibrant-metallic-fluid-32742-large.mp4",
      duration: "0:30",
      thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=500&q=80",
      isCustom: false
    }
  ],
  stats: [
    {
      id: "stat-1",
      label: "Projects Completed",
      value: "30+"
    },
    {
      id: "stat-2",
      label: "Happy Clients",
      value: "20+"
    },
    {
      id: "stat-3",
      label: "Years Experience",
      value: "5+"
    },
    {
      id: "stat-4",
      label: "Client Satisfaction",
      value: "100%"
    }
  ],
  contacts: [
    {
      id: "contact-1",
      name: "Alex Mercer",
      email: "alex@mercerdesign.co",
      subject: "Brand Design Request",
      message: "Hey Manshi, love your pastel aesthetic! We have an upcoming organic beauty line launching this fall and would love to collaborate on the brand packaging and identity.",
      createdAt: "2026-05-27T10:15:30.000Z"
    },
    {
      id: "contact-2",
      name: "Aoi Shimada",
      email: "aoi@neo-tokyo-interactive.jp",
      subject: "Interactive UI Project",
      message: "Hello from Tokyo! We are developing a meditation app and need a creative graphic artist to design calming UI screens and vector assets. Let's schedule a call.",
      createdAt: "2026-05-28T04:22:15.000Z"
    }
  ]
};

// Utility to read DB
function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), "utf-8");
      return INITIAL_DB;
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("DB read error, using falling back:", error);
    return INITIAL_DB;
  }
}

// Utility to write DB
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("DB write error:", error);
  }
}

async function startServer() {
  const app = express();

  // Parse JSON payloads with larger body limit for base64 file uploads (images & videos)
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Serve uploads folder statically so it's accessible directly
  app.use("/uploads", express.static(UPLOADS_DIR));

  // File upload endpoint
  app.post("/api/upload", (req, res) => {
    const { filename, type, base64 } = req.body;
    if (!filename || !base64) {
      return res.status(400).json({ error: "Missing filename or base64 data" });
    }

    try {
      // Strip metadata prefix if present (e.g., "data:image/jpeg;base64,")
      const base64Data = base64.replace(/^data:.*?;base64,/, "");
      const buffer = Buffer.from(base64Data, "base64");
      
      // Clean and safe unique filename
      const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const filePath = path.join(UPLOADS_DIR, safeName);
      
      fs.writeFileSync(filePath, buffer);
      const fileUrl = `/uploads/${safeName}`;
      
      res.status(201).json({ success: true, url: fileUrl });
    } catch (error: any) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to save uploaded file: " + error.message });
    }
  });

  // API REST Endpoints

  // Admin email notification endpoint
  app.post("/api/notify-admin", async (req, res) => {
    const { type, clientName, email, companyName, company, country, projectType, budgetRange, timeline, preferredCommunication, description, attachmentUrl, date, time, meetingType, purpose, notes } = req.body;
    
    console.log(`\n============== ADMIN NOTIFICATION: ${type} ==============`);
    console.log(`Name: ${clientName || "N/A"}`);
    console.log(`Email: ${email || "N/A"}`);
    if (companyName || company) console.log(`Company: ${companyName || company || "N/A"}`);
    if (country) console.log(`Country: ${country}`);
    if (projectType) console.log(`Project Type: ${projectType}`);
    if (budgetRange) console.log(`Budget: ${budgetRange}`);
    if (timeline) console.log(`Timeline: ${timeline}`);
    if (preferredCommunication) console.log(`Preferred Comms: ${preferredCommunication}`);
    if (date) console.log(`Date: ${date} | Time: ${time}`);
    if (meetingType) console.log(`Meeting Type: ${meetingType}`);
    if (purpose) console.log(`Purpose: ${purpose}`);
    if (description || notes) console.log(`Description/Notes: ${description || notes}`);
    if (attachmentUrl) console.log(`Attachment: ${attachmentUrl}`);
    console.log(`=========================================================\n`);

    try {
      // Lazy load nodemailer to avoid startup crashes if missing configuration
      const nodemailer = await import("nodemailer");
      
      const host = process.env.SMTP_HOST || "";
      const user = process.env.SMTP_USER || "";
      const pass = process.env.SMTP_PASS || "";
      const from = process.env.SMTP_FROM || "er.manshirai@gmail.com";
      const adminEmail = process.env.ADMIN_EMAIL || "raiisahab009@gmail.com";

      if (host && user && pass) {
        const transporter = nodemailer.createTransport({
          host,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === "true",
          auth: { user, pass }
        });

        const htmlContent = `
          <div style="font-family: sans-serif; padding: 24px; background-color: #FAF7FF; color: #1E1B26; border-radius: 16px; border: 1px solid #E0D7FF; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #7C5D99; margin-top: 0; font-size: 22px; font-weight: bold; border-bottom: 2px solid #FF9B71; padding-bottom: 8px;">${type} Received</h2>
            <p style="font-size: 14px; margin-bottom: 16px;">A new action was registered on your fullstack portfolio website.</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
              ${clientName ? `<tr><td style="padding: 8px 0; font-weight: bold; width: 150px;">Name:</td><td style="padding: 8px 0;">${clientName}</td></tr>` : ""}
              ${email ? `<tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #7C5D99;">${email}</a></td></tr>` : ""}
              ${companyName || company ? `<tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td style="padding: 8px 0;">${companyName || company}</td></tr>` : ""}
              ${country ? `<tr><td style="padding: 8px 0; font-weight: bold;">Country:</td><td style="padding: 8px 0;">${country}</td></tr>` : ""}
              ${projectType ? `<tr><td style="padding: 8px 0; font-weight: bold;">Project Type:</td><td style="padding: 8px 0;">${projectType}</td></tr>` : ""}
              ${budgetRange ? `<tr><td style="padding: 8px 0; font-weight: bold;">Budget Range:</td><td style="padding: 8px 0;">${budgetRange}</td></tr>` : ""}
              ${timeline ? `<tr><td style="padding: 8px 0; font-weight: bold;">Timeline:</td><td style="padding: 8px 0;">${timeline}</td></tr>` : ""}
              ${preferredCommunication ? `<tr><td style="padding: 8px 0; font-weight: bold;">Preferred Comms:</td><td style="padding: 8px 0;">${preferredCommunication}</td></tr>` : ""}
              ${date ? `<tr><td style="padding: 8px 0; font-weight: bold;">Date & Time:</td><td style="padding: 8px 0;">${date} at ${time} (${meetingType})</td></tr>` : ""}
              ${purpose ? `<tr><td style="padding: 8px 0; font-weight: bold;">Meeting Purpose:</td><td style="padding: 8px 0;">${purpose}</td></tr>` : ""}
              ${description || notes ? `<tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Message/Notes:</td><td style="padding: 8px 0; line-height: 1.5; background-color: #ffffff; padding: 10px; border-radius: 8px; border: 1px solid #E0D7FF;">${description || notes}</td></tr>` : ""}
              ${attachmentUrl ? `<tr><td style="padding: 8px 0; font-weight: bold;">Attachment:</td><td style="padding: 8px 0;"><a href="${attachmentUrl}" target="_blank" style="color: #FF9B71; font-weight: bold;">View Uploaded File</a></td></tr>` : ""}
            </table>
            <div style="margin-top: 24px; font-size: 11px; text-align: center; color: #6B5A78; border-top: 1px solid #E0D7FF; padding-top: 12px;">
              Manshi Rai Fullstack CRM Platform • Auto-generated dispatch
            </div>
          </div>
        `;

        await transporter.sendMail({
          from,
          to: adminEmail,
          subject: `[Portfolio Notification] ${type} - ${clientName || "New Event"}`,
          html: htmlContent
        });

        console.log("Admin notified successfully via SMTP dispatch.");
      } else {
        console.log("SMTP not configured in local environment variables. Console log acts as local delivery.");
      }
    } catch (mailErr) {
      console.error("Nodemailer dispatch failed:", mailErr);
    }

    res.json({ success: true, message: "Notification handled" });
  });

  // AI Chat Assistant utilizing Google Gemini 3.5-flash
  app.post("/api/chat-assistant", async (req, res) => {
    const { message, chatHistory } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message query" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured inside server credentials." });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      // Load dynamic database info to inject as system grounding instruction
      const dbData = readDB();
      const skillsText = (dbData.skills || []).map((s: any) => `${s.name}: ${s.category || ""}`).join(", ");
      const projectsText = (dbData.projects || []).map((p: any) => `Title: ${p.title}\nCategory: ${p.category}\nDescription: ${p.description}\nTags: ${(p.tags || []).join(", ")}\nURL: ${p.url || ""}`).join("\n---\n");
      const experienceText = (dbData.experiences || []).map((e: any) => `Company: ${e.company}\nRole: ${e.role}\nDuration: ${e.duration}\nDescription: ${e.description}\nSkills: ${(e.skills || []).join(", ")}`).join("\n---\n");
      const statsText = (dbData.stats || []).map((s: any) => `${s.label}: ${s.value}`).join(", ");
      const certificateText = (dbData.certificates || []).map((c: any) => `Name: ${c.title}\nIssuer: ${c.issuer}`).join("\n---\n");

      const systemPrompt = `You are a helpful, extremely professional, and friendly AI chatbot representing Manshi Rai (Full Stack Developer & Graphic/UI Designer).
You must act as a virtual representative and assistant on her personal portfolio.
Answer any questions directly using the following official portfolio database context. Keep answers short, structured, and professional.

PORTFOLIO DATABASE:
- Representative: Manshi Rai
- Role: Full Stack Developer, MERN Developer, UI/UX Designer, Graphic Designer
- Location: Mumbai, Maharashtra, India
- Stats: ${statsText}
- Core Skills: ${skillsText}
- Professional Experience:
${experienceText}
- Projects Handled:
${projectsText}
- Verified Certificates:
${certificateText}
- Available Services: Full Stack Web Development, MERN Stack Applications, REST API Development, Admin Dashboard Development, Firebase Integration, UI/UX Design, Graphic Design, Brand Identity Design
- Availability: Open for Freelance Projects, Remote Roles, Full-Time contracts
- Contact / Support email: er.manshirai@gmail.com
- Contact / WhatsApp phone: +91-7974499447

CRITICAL BOUNDARIES:
- Strictly answer based ONLY on the above verified data. If someone asks about something not defined in the database, politely reply that you do not have that specific information and offer to connect them directly to Manshi.
- DO NOT hallucinate, mock, or invent any external project links, phone numbers, emails, addresses, or clients.
- Use clean Markdown styling (bullet points, bold text) for easy scanning.
- If they ask to book a meeting, collaborate, or hire Manshi, gently advise them to click the prominent "Hire Me" or "Schedule Meeting" action buttons at the top of the portfolio.`;

      // Formulate query using gemini-3.5-flash
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: "user", parts: [{ text: `System context: ${systemPrompt}` }] },
          ...(chatHistory || []).map((chat: any) => ({
            role: chat.role === "user" ? "user" : "model",
            parts: [{ text: chat.text }]
          })),
          { role: "user", parts: [{ text: message }] }
        ],
        config: {
          temperature: 0.7,
        }
      });

      const reply = response.text || "I apologize, I'm currently unable to formulate a response. Please reach out to me directly!";
      res.json({ success: true, reply });
    } catch (err: any) {
      console.error("Gemini Assistant error:", err);
      res.status(500).json({ error: "Failed to query AI Assistant: " + err.message });
    }
  });

  // Fetch all portfolio data
  app.get("/api/portfolio", (_req, res) => {
    const data = readDB();
    res.json(data);
  });

  // Contact form submission
  app.post("/api/contacts", (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields: name, email, message" });
    }

    const dbData = readDB();
    const newMessage = {
      id: `contact-${Date.now()}`,
      name,
      email,
      subject: subject || "No Subject",
      message,
      createdAt: new Date().toISOString()
    };

    dbData.contacts.unshift(newMessage);
    writeDB(dbData);

    res.status(201).json({ success: true, message: newMessage });
  });

  // Admin: Delete contact submission
  app.delete("/api/contacts/:id", (req, res) => {
    const { id } = req.params;
    const dbData = readDB();
    const originalLength = dbData.contacts.length;
    dbData.contacts = dbData.contacts.filter((c: any) => c.id !== id);
    
    if (dbData.contacts.length === originalLength) {
      return res.status(404).json({ error: "Message not found" });
    }

    writeDB(dbData);
    res.json({ success: true, message: "Message deleted" });
  });

  // Create new project
  app.post("/api/projects", (req, res) => {
    const { title, category, description, image, tags, url } = req.body;
    if (!title || !category || !description) {
      return res.status(400).json({ error: "Missing required project fields" });
    }

    const dbData = readDB();
    const newProject = {
      id: `proj-${Date.now()}`,
      title,
      category,
      description,
      image: image || "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: Array.isArray(tags) ? tags : ["Creative", "Branding"],
      url: url || "",
      isCustom: true
    };

    dbData.projects.unshift(newProject);
    writeDB(dbData);

    res.status(201).json({ success: true, project: newProject });
  });

  // Delete project
  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const dbData = readDB();
    const originalLength = dbData.projects.length;
    dbData.projects = dbData.projects.filter((p: any) => p.id !== id);

    if (dbData.projects.length === originalLength) {
      return res.status(404).json({ error: "Project not found" });
    }

    writeDB(dbData);
    res.json({ success: true, message: "Project deleted successfully" });
  });

  // Add new video/motion work
  app.post("/api/videos", (req, res) => {
    const { title, url, duration, thumbnail } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Missing video title" });
    }

    const dbData = readDB();
    const newVideo = {
      id: `vid-${Date.now()}`,
      title,
      url: url || "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-31742-large.mp4",
      duration: duration || "1:00",
      thumbnail: thumbnail || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
      isCustom: true
    };

    dbData.videos.unshift(newVideo);
    writeDB(dbData);

    res.status(201).json({ success: true, video: newVideo });
  });

  // Delete video
  app.delete("/api/videos/:id", (req, res) => {
    const { id } = req.params;
    const dbData = readDB();
    const originalLength = dbData.videos.length;
    dbData.videos = dbData.videos.filter((v: any) => v.id !== id);

    if (dbData.videos.length === originalLength) {
      return res.status(404).json({ error: "Video not found" });
    }

    writeDB(dbData);
    res.json({ success: true, message: "Video deleted successfully" });
  });

  // Update stats
  app.put("/api/stats", (req, res) => {
    const { stats } = req.body;
    if (!Array.isArray(stats)) {
      return res.status(400).json({ error: "Invalid stats array" });
    }

    const dbData = readDB();
    dbData.stats = stats;
    writeDB(dbData);

    res.json({ success: true, stats: dbData.stats });
  });

  // Vite Integration for Asset Serving / SPA
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom fullstack server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
