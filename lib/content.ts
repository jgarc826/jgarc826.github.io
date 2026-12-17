// Everything user-visible on the site lives in this file.

export const site = {
  name: "Jessy Garcia",
  email: "jgarc826@ucr.edu",
  github: "https://github.com/jgarc826",
  discord: "https://discord.com/users/1023000173057687593",
  linkedin: "https://www.linkedin.com/in/jessygarcia2/",
  resume: "/resume.pdf",
};

export const intro = {
  greeting:
    "Hello! My name is Jessy Garcia, and I'm a Data Science Graduate from UC Riverside (Chancellor's Scholar, 3.6 GPA) with experience in software engineering, research, and teaching.",
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  wide?: boolean; // wide cards span two columns on desktop
  cover?: "blue" | "violet" | "sunrise" | "mint"; // gradient cover art
};

export const projects: Project[] = [
  {
    title: "VisionSort — edge-AI part sorter",
    description:
      "Undergraduate research at UC Riverside — a part sorter on a Jetson Orin Nano that captures a part on camera, classifies it on the GPU, and commands an ESP32 bin controller in 100 ms. Moving the model from CPU to a TensorRT FP16 engine cut inference latency 82%.",
    tags: ["Python", "PyTorch", "TensorRT", "OpenCV"],
    // Repo is private as of Dec 2026 — add the link if it goes public.
    wide: true,
    cover: "blue",
  },
  {
    title: "StudyBuddy — deep-focus study tracker",
    description:
      "A study timer and hours tracker that deploys itself — the whole AWS backend is defined in Terraform, and every merge goes live after 65 unit tests and a Terraform plan check pass in CI.",
    tags: ["JavaScript", "AWS", "Terraform"],
    link: "https://github.com/jgarc826/StudyBuddy-Timer",
    cover: "mint",
  },
  {
    title: "Live Fit — workout tracker",
    description:
      "A local-first workout tracker PWA with a native iOS build — log lifts with quick steppers, an automatic rest timer, saved routines, and progress charts for estimated 1RM and volume. Everything stays on your device and works offline.",
    tags: ["React", "TypeScript", "Capacitor"],
    link: "https://live-fit-nu.vercel.app",
    cover: "sunrise",
  },
  {
    title: "wasm-bpf contributions",
    description:
      "Open-source work on a WebAssembly eBPF runtime — closed a sandbox escape where guest modules could pass arbitrary host file paths, and redesigned the C++ runtime's WASI preopen flow, with 2 PRs merged upstream.",
    tags: ["Rust", "C++", "eBPF"],
    link: "https://github.com/eunomia-bpf/wasm-bpf",
    cover: "violet",
  },
  {
    title: "PHIL — AI Gmail assistant",
    description:
      "A Chrome extension that lives in Gmail's side panel, summarizing messages and triaging the inbox with AI. Gmail and Gemini APIs with local caching, deduplication, and message-state handling so nothing gets processed twice.",
    tags: ["JavaScript", "Chrome Extensions", "Gemini API"],
    link: "https://github.com/Dekamayaro/PHIL",
    cover: "blue",
  },
  {
    title: "Battlestar RPG",
    description:
      "A 3.4k-line C++ RPG engine built with a five-person team — 23 classes, a max-heap combat scheduler for speed-based turns, and 10+ GoogleTest suites keeping it honest.",
    tags: ["C++", "GoogleTest", "CMake"],
    cover: "sunrise",
  },
  {
    title: "TAG club website",
    description:
      "A club website built with ACM at UCR — explore traditional board games like Go and Mahjong, with authentic tea on the side.",
    tags: ["JavaScript", "ACM at UCR"],
    link: "https://github.com/acm-ucr/tag-website",
    cover: "blue",
  },
  {
    title: "Grow A Pet Ultimate — live Roblox game",
    description:
      "A live multiplayer Roblox pet-ranch game — grow pets from eggs, show them off for coins, and steal from unlocked ranches. Server-authoritative stealing that can't dupe or lose pets, 61 procedural pet species, and a 266-check in-engine self-test, with the whole map and UI generated from code.",
    tags: ["Luau", "Roblox", "Rojo"],
    link: "https://www.roblox.com/games/105957707048201",
    wide: true,
    cover: "violet",
  },
];

export type ExperienceItem = {
  title: string;
  org: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    title: "Software Engineering Fellow",
    org: "University of California, Riverside",
    period: "Jun — Aug 2026",
    description:
      "Shipped a multi-agent LLM assistant for UCR students on a six-person fellowship team — 14 tools over the live Canvas API, Google Calendar sync, a 132-test offline suite, and the team's CI pipeline built from scratch.",
  },
  {
    title: "CS Grader & CS Education Research Assistant",
    org: "University of California, Riverside",
    period: "Aug 2025 — Present",
    description:
      "Built a scikit-learn pipeline over assignment and midterm data that flags students most at risk of failing, and now lead weekly C++ and Python labs for 300+ students.",
  },
  {
    title: "Test Engineer",
    org: "EcoCar EV Laboratory · UC Riverside",
    period: "Mar 2025 — Mar 2026",
    description:
      "Model-in-the-loop testing of drive systems on the team's Cadillac LYRIQ challenge vehicle, plus Python automation that orchestrates the lab's overnight testing pipelines.",
  },
  {
    title: "Data Scientist Intern",
    org: "USC · Keck School of Medicine",
    period: "Jun — Aug 2025",
    description:
      "Modeled the link between electric-vehicle adoption and asthma ER visits across a decade of California ZIP-code data — models adjusted for socioeconomic status showed 3–9% fewer visits. Presented at the USC SIBS symposium.",
  },
  {
    title: "Data Scientist Intern",
    org: "Lawrence Livermore National Laboratory",
    period: "Jul — Aug 2024",
    description:
      "Benchmarked XGBoost, LightGBM, and CNN models across 16,000+ ECG samples — reaching over 98% classification accuracy.",
  },
  {
    title: "B.S. Data Science",
    org: "University of California, Riverside",
    period: "Graduated Dec 2026",
    description:
      "3.6 GPA — Chancellor's Scholar. Coursework in data structures & algorithms, software construction, databases, computer vision, machine learning, natural language processing, and robotics.",
  },
];
