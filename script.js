// Code Nova 3D Portal & App Logic

const skills = [
  "C, C++ & Python", "PyTorch & Data Structures", "Computer Vision", "Backend Architecture",
  "Java & JavaScript (JS)", "Node.js & PHP", "HTML & CSS / Front-End Development", "App Development",
  "AI & ML (Artificial Intelligence & Machine Learning)", "Game Development & Interactive Tech",
  "Statistical Data Analysis & Correlation Analysis", "Data Visualization", "MATLAB & MySQL",
  "Cyber Security", "User Interface (UI) Development", "Logo Making", "AutoCAD",
  "Account Management & Financial Analysis", "Teaching Assistant"
];

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  skills.forEach((s) => {
    const el = document.createElement("span");
    el.className = "px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-xs sm:text-sm font-semibold transition";
    el.textContent = s;
    grid.appendChild(el);
  });
}

const projects = [
  {
    title: "Smart Microwave Imaging for Cancer Detection",
    badge: "95% Accuracy • MedTech AI",
    category: "ai",
    icon: "fa-heart-pulse text-rose-500",
    desc: "Advanced non-invasive medical screening system using smart microwave sensor arrays and AI models for early cancer anomaly detection."
  },
  {
    title: "Air Quality Index (AQI) Monitoring & Prediction System",
    badge: "Aug 2025 – Present • GovTech IoT",
    category: "iot",
    icon: "fa-wind text-emerald-500",
    desc: "Developed by Code Nova Institute of Technology, the AQI Monitoring & Prediction System is an advanced, end-to-end IoT and software solution designed to track, analyze, and forecast air pollution levels in real-time to help citizens, organizations, and government bodies make informed decisions."
  },
  {
    title: "Convex Shape Detection Bot",
    badge: "Robotics & OpenCV",
    category: "iot",
    icon: "fa-robot text-purple-500",
    desc: "Robotics navigation system combining ultrasonic sensors, OpenCV depth mapping, and convex shape identification algorithms."
  },
  {
    title: "Smart Home Automation System",
    badge: "Smart IoT Ecosystem",
    category: "iot",
    icon: "fa-house-signal text-amber-500",
    desc: "IoT ecosystem featuring voice command controls, energy consumption optimization, and real-time remote climate dashboard monitoring."
  },
  {
    title: "AI / ML Instability in Liquid",
    badge: "Statistical + Regression ML",
    category: "ai",
    icon: "fa-droplet text-sky-500",
    desc: "Analyses droplet instability using statistical methods and machine learning. Studies wavelength and diameter data, the effect of inlet conditions, and develops a regression model with a user-friendly interface for automated processing and prediction."
  }
];

function renderProjects(filter = "all") {
  const container = document.getElementById("projectsContainer");
  if (!container) return;
  container.innerHTML = "";
  projects
    .filter((p) => filter === "all" || p.category === filter)
    .forEach((p) => {
      const card = document.createElement("div");
      card.className = "glass-3d p-6 rounded-2xl flex flex-col justify-between cursor-pointer";
      card.onclick = () => openModal(p);
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-300 text-xs font-bold">${p.badge}</span>
            <i class="fa-solid ${p.icon} text-lg"></i>
          </div>
          <h3 class="text-lg font-bold">${p.title}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">${p.desc}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
          <span>View Details</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </div>
      `;
      container.appendChild(card);
    });
}

function filterProjects(cat, btn) {
  document.querySelectorAll(".proj-tab").forEach((b) => {
    b.className = "proj-tab px-3.5 py-2 rounded-xl glass-3d";
  });
  btn.className = "proj-tab px-3.5 py-2 rounded-xl bg-blue-600 text-white";
  renderProjects(cat);
}

const storeItems = [
  {
    name: "Project-Based Learning & CSE Tracks",
    tag: "Education Store",
    desc: "Hands-on training in CS, Cybersecurity, Data Engineering & algorithms from school to B.Tech level."
  },
  {
    name: "Custom Software & AI/ML Solutions",
    tag: "Software Store",
    desc: "Scalable Python, C/C++, web, mobile & ML solutions built with strong engineering standards."
  },
  {
    name: "Interactive Gaming Development",
    tag: "Gaming Studio",
    desc: "Innovative gaming concepts, mechanics & interactive digital experiences under Code Nova."
  },
  {
    name: "Research & IoT Project Prototypes",
    tag: "R&D Store",
    desc: "Applied systems spanning computer vision, smart sensors, analytics & real-world deployment."
  }
];

function renderStore() {
  const grid = document.getElementById("storeGrid");
  if (!grid) return;
  grid.innerHTML = "";
  storeItems.forEach((item) => {
    const div = document.createElement("div");
    div.className = "p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col justify-between";
    div.innerHTML = `
      <div>
        <span class="text-[11px] font-mono font-bold text-amber-500 uppercase">${item.tag}</span>
        <h4 class="text-base font-bold mt-1">${item.name}</h4>
        <p class="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${item.desc}</p>
      </div>
      <a href="#contact" class="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
        Request from Store <i class="fa-solid fa-arrow-right"></i>
      </a>
    `;
    grid.appendChild(div);
  });
}

const courses = [
  { code: "IC-161P", name: "Applied Electronic Lab" },
  { code: "CS-305", name: "Artificial Intelligence" },
  { code: "CS-214", name: "Computer Organization" },
  { code: "DS-201", name: "Data Handling and Visualization" },
  { code: "CS-660", name: "Data Mining for Decision Making" },
  { code: "IC-201P", name: "Design Practicum" },
  { code: "CS-212", name: "Design and Analysis of Algorithms" },
  { code: "CS-304", name: "Formal Languages and Automata Theory" },
  { code: "IC-102P", name: "Foundations of Design Practicum" },
  { code: "IC-140", name: "Graphics for Design" },
  { code: "DS-411", name: "Information Security and Privacy" },
  { code: "CS-309", name: "Information and Database System" },
  { code: "IC-152", name: "Introduction to Python and Data Science" },
  { code: "IC-272", name: "Machine Learning" },
  { code: "CS-208", name: "Mathematical Foundations of Computer Science" },
  { code: "CS-312", name: "Operating System" },
  { code: "DS-411", name: "Optimization for Data Science" },
  { code: "CS-302", name: "Paradigms of Programming" },
  { code: "IC-252", name: "Probability and Statistics" },
  { code: "CS-213", name: "Reverse Engineering" },
  { code: "CS-303", name: "Software Engineering" }
];

function renderCourses() {
  const input = document.getElementById("courseFilterInput");
  const grid = document.getElementById("coursesListGrid");
  if (!grid) return;
  const q = input ? input.value.toLowerCase() : "";
  grid.innerHTML = "";
  courses
    .filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q))
    .forEach((c) => {
      const item = document.createElement("div");
      item.className = "flex items-center justify-between p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800";
      item.innerHTML = `
        <span class="text-sm font-semibold">${c.name}</span>
        <span class="text-xs font-mono font-bold px-2.5 py-1 rounded bg-blue-500/15 text-blue-600 dark:text-blue-300 ml-2 shrink-0">${c.code}</span>
      `;
      grid.appendChild(item);
    });
}

function switchStoryLang(lang) {
  const hi = document.getElementById("storyHindi");
  const en = document.getElementById("storyEnglish");
  const btnHi = document.getElementById("btnStoryHi");
  const btnEn = document.getElementById("btnStoryEn");
  if (lang === "hi") {
    hi.classList.remove("hidden");
    en.classList.add("hidden");
    btnHi.className = "px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold";
    btnEn.className = "px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-bold";
  } else {
    en.classList.remove("hidden");
    hi.classList.add("hidden");
    btnEn.className = "px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold";
    btnHi.className = "px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-bold";
  }
}

function simulateAqiTelemetry() {
  const el = document.getElementById("aqiTelemetryText");
  const sampleAqi = Math.floor(Math.random() * 65) + 45;
  const pm25 = (Math.random() * 28 + 12).toFixed(1);
  if (el) {
    el.textContent = `Chandigarh Node #04 • Sample AQI: ${sampleAqi} (PM2.5: ${pm25} µg/m³) • 68% Milestone`;
  }
  showToast(`Chandigarh AQI Sample: ${sampleAqi}`);
}

// 3D Tilt Effect on Founder Photo Card
(function init3DTilt() {
  const card = document.getElementById("tiltCard");
  if (!card) return;
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((0.5 - (y / rect.height))) * 16;
    card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
})();

function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById("themeIcon");
  html.classList.toggle("dark");
  const isDark = html.classList.contains("dark");
  localStorage.setItem("codenova_theme", isDark ? "dark" : "light");
  if (icon) icon.className = isDark ? "fa-solid fa-sun text-sm" : "fa-solid fa-moon text-sm";
}

function toggleMobileDrawer() {
  document.getElementById("mobileDrawer").classList.toggle("hidden");
}

function openModal(p) {
  document.getElementById("modalBadge").textContent = p.badge;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("projectModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("projectModal").classList.add("hidden");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3000);
}

function copyText(txt) {
  navigator.clipboard.writeText(txt);
  showToast("Copied: " + txt);
}

function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Meena;Dilip;;Mr.;",
    "FN:Mr. Dilip Meena (Code Nova)",
    "ORG:Code Nova Institute of Technology",
    "TITLE:Founder • B.Tech CSE IIT Mandi (Batch 2026)",
    "TEL;TYPE=CELL:+917877598620",
    "TEL;TYPE=WORK:+919001289735",
    "EMAIL:dilipmeena9680@gmail.com",
    "EMAIL:cnit1012@gmail.com",
    "ADR;TYPE=WORK:;;Surakshit Nagar;Lalsot;Dausa, Rajasthan;303503;India",
    "END:VCARD"
  ].join("\n");
  const blob = new Blob([vcard], { type: "text/vcard" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Dilip_Meena_CodeNova.vcf";
  a.click();
  showToast("vCard Downloaded!");
}

function submitEmailForm(e) {
  e.preventDefault();
  const name = document.getElementById("userName").value;
  const contact = document.getElementById("userContact").value;
  const topic = document.getElementById("userTopic").value;
  const msg = document.getElementById("userMsg").value;
  const subject = encodeURIComponent(`[Code Nova] ${topic} - ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nContact: ${contact}\nTopic: ${topic}\n\nMessage:\n${msg}`);
  window.location.href = `mailto:dilipmeena9680@gmail.com?cc=cnit1012@gmail.com&subject=${subject}&body=${body}`;
}

function sendWhatsAppMsg() {
  const name = document.getElementById("userName").value || "Visitor";
  const topic = document.getElementById("userTopic").value;
  const msg = document.getElementById("userMsg").value || "Hello Dilip Ji, I visited Code Nova portal.";
  const text = encodeURIComponent(`*Code Nova Inquiry*\n*Name:* ${name}\n*Topic:* ${topic}\n*Message:* ${msg}`);
  window.open(`https://wa.me/917877598620?text=${text}`, "_blank");
}

function installAppPrompt() {
  alert(
    "Install Code Nova 3D App:\n\n" +
    "• Android / Chrome: Browser menu (⋮) -> 'Add to Home screen' / 'Install App'.\n" +
    "• iPhone / Safari: Share button -> 'Add to Home Screen'.\n" +
    "• Desktop: Address bar ke Install icon par click karein."
  );
}

(function initManifest() {
  const manifest = {
    name: "Code Nova Institute of Technology - Dilip Meena",
    short_name: "CodeNova 3D",
    start_url: ".",
    display: "standalone",
    background_color: "#050814",
    theme_color: "#2563eb",
    icons: [{
      src: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%232563eb'/><text x='50' y='64' font-size='44' font-family='Arial' font-weight='bold' fill='white' text-anchor='middle'>CN</text></svg>",
      sizes: "192x192",
      type: "image/svg+xml"
    }]
  };
  const blob = new Blob([JSON.stringify(manifest)], { type: "application/json" });
  const link = document.createElement("link");
  link.rel = "manifest";
  link.href = URL.createObjectURL(blob);
  document.head.appendChild(link);
})();

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("codenova_theme");
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
    const icon = document.getElementById("themeIcon");
    if (icon) icon.className = "fa-solid fa-moon text-sm";
  }
  renderSkills();
  renderProjects();
  renderStore();
  renderCourses();
});