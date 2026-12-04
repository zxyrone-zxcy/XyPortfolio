// Knowledge base for the chatbot's retrieval (RAG).
// One chunk = one self-contained fact/topic. Edit/add chunks here when the site changes;
// `tags` are extra search words (synonyms) that help questions find the right chunk.
export const CHUNKS = [
  // ---------- About ----------
  {
    id: "about",
    page: "Home",
    title: "About Xyrone",
    tags: "who are you introduction bio summary background student developer xy objective looking for job role hire location based where from pasig philippines website",
    text: "Xyrone Edmund Zamudio (goes by Xy) is a BSIT student and junior web developer based in Pasig City, Philippines (website: xy.zxyrone.dev). He likes building things people can actually use, from a sign language learning site to a dashboard that makes labor data easy to read. He works mostly in Laravel, JavaScript, React and databases, and uses AI tools to build faster without losing track of how the code works. He is looking for a developer role where he can keep learning while contributing to real products. Roles listed on the site: Pubmat Designer @ AWS SBG-JRU, Junior Developer, Database Specialist.",
  },
  {
    id: "motto",
    page: "Home",
    title: "Motto and approach",
    tags: "philosophy mission goal ai approach",
    text: 'His motto: "Building systems with code, uncovering answers with data." He builds thoughtful digital systems, turns data into useful decisions, and is sharpening that craft by working with AI to design, build and ship faster and smarter.',
  },
  {
    id: "skills",
    page: "Home",
    title: "Tech stack and skills",
    tags: "skills technologies tools languages programming stack frameworks database know use frontend front-end backend back-end javascript java python php sql html css laravel blade react vite chart.js oracle mongodb supabase git github vercel rest api responsive ai agentic copilot antigravity claude code codex mcp photoshop premiere after effects",
    text: "Skills from his resume. Languages: JavaScript, Java, Python, PHP, SQL, HTML5, CSS3. Frameworks: Laravel (Blade), React, Vite, Chart.js. Databases: Oracle Database, MongoDB, Supabase. Tools: Git, GitHub, Vercel, REST APIs, responsive web design. AI-assisted development: Claude and Claude Code, GitHub Copilot Chat, Codex, Antigravity, Model Context Protocol (MCP). Creative: Adobe Photoshop, Premiere Pro and After Effects.",
  },
  {
    id: "math-arduino",
    page: "Home",
    title: "Math background and Arduino truck",
    tags: "hobby interests math calculus arduino hardware truck friend robot",
    text: "Before IT, Xy enjoyed solving math problems; pre-calculus and basic calculus were right up his alley. A friend and he built a small line-following truck with an Arduino, his first hands-on experience getting code and hardware to talk to each other.",
  },
  {
    id: "pressure",
    page: "Home",
    title: "Pressure of entering IT",
    tags: "challenge doubt overwhelmed learning curve mindset advice",
    text: "Entering IT brought pressure: it feels like everyone expects you to know many languages, networking and cloud right away. Xy reminds himself that math taught him to break down tough logic, and that nobody knows everything; once he accepts that, the learning curve feels like just another problem to solve.",
  },
  {
    id: "contact",
    page: "Home",
    title: "Contact and social links",
    tags: "contact reach email hire social facebook linkedin instagram cv resume download message",
    text: "Social links on the home page: LinkedIn in/xyronezamudio1018 (https://www.linkedin.com/in/xyronezamudio1018/), Instagram @zxcyrone_ (https://www.instagram.com/zxcyrone_/), Facebook (https://www.facebook.com/zxcy.1018). His resume/CV can be viewed and downloaded from the \"View CV\" button on the home page. Design work is posted under @zx_xyrone.",
  },

  // ---------- Education ----------
  {
    id: "edu-college",
    page: "Experience",
    title: "Education: BS Information Technology, Jose Rizal University",
    tags: "school university college degree course study bsit jru education studying",
    text: "Bachelor of Science in Information Technology at Jose Rizal University (Mandaluyong City), June 2024 to present. Relevant coursework: Programming, Database Systems, Computer Networking, Hardware & Software and Project Management.",
  },
  {
    id: "edu-hs",
    page: "Experience",
    title: "Education: Nagpayong High School",
    tags: "high school senior stem honors award research paper sci-tok achievements graduated",
    text: "Nagpayong High School (Pasig City), Senior High School STEM strand, 2022 to 2025. Graduated with High Honors. Placed 3rd in the Sci-Tok Experiment in Grade 11. Earned Best STEM Research Paper in Grade 12.",
  },

  // ---------- Experience ----------
  {
    id: "exp-aws-creative",
    page: "Experience",
    title: "Creative Officer, AWS Student Builder Group - JRU Chapter",
    tags: "work job experience aws creative officer organization student builder group sbg design publication",
    text: "Creative Officer at the AWS Student Builder Group - Jose Rizal University Chapter (Mandaluyong City), 2026 to present. Designs publication materials and visual content for chapter events, recruitment drives and community features, working with officers to turn event concepts into clear visuals under deadline. Maintains a consistent visual identity across the chapter's output and revises designs from team feedback.",
  },
  {
    id: "exp-editor",
    page: "Experience",
    title: "Photo Editor / Video Content Editor",
    tags: "work job experience video editing photo premiere creative media editor",
    text: "Freelance Photo Editor / Video Content Editor (creative media, Pasig City), 2025 to present. Applies composition, color-adjustment and visual-design principles to photo and video edits, organizing and refining digital assets into clean deliverables shipped on schedule.",
  },
  {
    id: "exp-barista",
    page: "Experience",
    title: "Barista, Frosh Tea",
    tags: "work job experience barista customer service part-time first job",
    text: "Barista at Frosh Tea (Pasig City), December 2023. Served customers and prepared beverages during peak hours, building communication, time-management and customer-service skills.",
  },

  // ---------- Projects ----------
  {
    id: "proj-signwise",
    page: "Projects",
    title: "SignWise: American Sign Language",
    tags: "project asl sign language learning app web laravel blade vite group camera practice lessons",
    text: "SignWise (2026, group project; Laravel, Blade, Vite, JavaScript) is a web platform that teaches American Sign Language through short guided lessons, paired with a camera-based practice preview that runs entirely in the browser so no video leaves the device. It has account registration, sign-in and saved progress so learners can revisit lessons and track every sign they've practiced. Live: https://signwiseasl.vercel.app/",
  },
  {
    id: "proj-login",
    page: "Projects",
    title: "Simple Log-In System",
    tags: "project login authentication security group sign-in registration forgot password validation",
    text: "Simple Log-In System (2025, group project; JavaScript, HTML5, CSS3) implements sign-in, registration and forgot-password flows with client-side validation, applying safe authentication practices such as sending password-reset links only to a verified email address. Live: https://simple-login-system-grupo.vercel.app/",
  },
  {
    id: "proj-aws-reviewer",
    page: "Projects",
    title: "AWS-AI/ML Reviewer",
    tags: "project aws aiml machine learning exam reviewer certification mla-c02 mla c02 practice questions quiz",
    text: "AWS Machine Learning Reviewer (2026; Laravel, Blade, JavaScript, static deployment) is a free, publicly deployed practice platform for the AWS Certified Machine Learning Engineer - Associate exam: 180 questions across 30 topics, with an explanation for every answer choice. It has topic browsing, a shuffled quick-quiz mode and keyboard-driven answering, and stores progress in the browser so it needs no login or backend. Live: https://aws-reviewer-aimlengr.vercel.app/",
  },
  {
    id: "proj-underemployment",
    page: "Projects",
    title: "PH Underemployment Dashboard",
    tags: "project data dashboard visualization analytics philippines underemployment datasets youth labor chart.js",
    text: "PH Youth Underemployment Dashboard (2026; JavaScript, Chart.js) analyzes underemployment among Filipinos aged 15-34 across 68 months of labor-force data, cleaned and reshaped into age-cohort and sex breakdowns. It has three linked views: a time-series timeline with a month slider, a male-versus-female comparison within each cohort, and a drill-down that re-scopes every chart to a chosen year or month. Live: https://ph-underemployment-dashboard.vercel.app/",
  },
  {
    id: "proj-tarantech",
    page: "Projects",
    title: "TaranTech E-Portfolio",
    tags: "project eportfolio portfolio website tarantech group vite",
    text: "TaranTech Group E-Portfolio (2026, group project; Vite, JavaScript, HTML5, CSS3) presents a semester of academic work, performance tasks, assessments and reflections for four members, with an interactive hover-driven landing page that routes visitors into each member's portfolio. Live: https://tarantech-eportfolio.vercel.app/",
  },
  {
    id: "proj-pubmat",
    page: "Projects",
    title: "Pubmat (publication material) designs",
    tags: "design graphic social media poster pubmat aws sbg recruitment fireside general assembly creative",
    text: "Xy designs pubmats for AWS - SBG JRU, including event promotions and community features: a tribute to the organization's president, a concept-driven social design about curiosity, a General Assembly Fireside Chat poster, an AWS Student Builder Group Contributors feature, and a recruitment pubmat for AWS SBG JRU.",
  },

  // ---------- Certifications ----------
  {
    id: "cert-overview",
    page: "Certifications",
    title: "All certifications and course completions",
    tags: "list all certifications certificates credentials badges courses completions how many overview",
    text: "Professional credentials (Credly badges): CompTIA IT Fundamentals+, Cisco JavaScript Essentials 1 and 2, IT Specialist - Databases (Certiport) and Claude Certified Developer - Foundations (Anthropic). Course completions: two Huawei ICT Academy courses (Computer Networks Experiment, HCIA-Datacom V1.0), four AWS MLA-C02 domain review courses, and five Anthropic courses (AI Fluency, Building with the Claude API, Introduction to MCP, Introduction to Agent Skills, Claude Code in Action). Details and links are on the Certifications page.",
  },
  {
    id: "cert-comptia",
    page: "Certifications",
    title: "CompTIA IT Fundamentals+",
    tags: "certification certificate credential comptia itf fundamentals earned badge credly",
    text: "CompTIA IT Fundamentals+ (CompTIA), earned, issued 2024-12-05, no expiration. Foundational IT knowledge and troubleshooting concepts. Badge: https://www.credly.com/badges/f92e6647-a29a-40d0-9f2a-55f894224d12/public_url",
  },
  {
    id: "cert-cisco-js",
    page: "Certifications",
    title: "Cisco JavaScript Essentials 1 & 2",
    tags: "certification certificate credential cisco javascript js networking academy earned badge credly",
    text: "Cisco JavaScript Essentials 1 and 2 (Cisco Networking Academy), both earned and issued 2026-07-23, no expiration: JavaScript programming fundamentals and core concepts. Essentials 1: https://www.credly.com/badges/f4f58d47-2a54-4cfd-9221-048608479b4d/public_url. Essentials 2: https://www.credly.com/badges/0c94dc1c-8d58-4c70-aec1-7ca91b036e8e/public_url",
  },
  {
    id: "cert-databases",
    page: "Certifications",
    title: "IT Specialist - Databases",
    tags: "certification certificate credential certiport database sql earned badge credly",
    text: "IT Specialist - Databases (Certiport), earned, issued 2026-05-06, expires 2031-05-06: database concepts, data management and SQL fundamentals. Badge: https://www.credly.com/badges/284ae140-9ca6-4365-ac18-77f81311a9af/public_url",
  },
  {
    id: "cert-huawei",
    page: "Certifications",
    title: "HCIA-Datacom V1.0 course completion (Huawei)",
    tags: "course completion huawei ict academy datacom networking networks certificate 2026",
    text: "Two Huawei ICT Academy course completion certificates: Computer Networks Experiment (issued 2026-09-09) and HCIA-Datacom V1.0 Course (issued 2026-10-11). Course completions don't expire. Both certificate images are on the Certifications page.",
  },
  {
    id: "cert-aws-mla",
    page: "Certifications",
    title: "AWS Machine Learning Engineer Associate (MLA-C02) domain reviews",
    tags: "course completion aws amazon training certification machine learning engineer associate mla-c02 domain review ml cloud 2026",
    text: "Four AWS Training & Certification course completion certificates, all completed 2026-11-16: Domain 1, 2, 3 and 4 Review courses for the AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam. These are exam-prep course completions, not the AWS certification itself. Course completions don't expire. All four certificates are on the Certifications page.",
  },
  {
    id: "cert-claude-developer",
    page: "Certifications",
    title: "Claude Certified Developer - Foundations (Anthropic)",
    tags: "certification certificate credential anthropic claude certified developer foundations ai llm api agents mcp earned badge credly",
    text: "Claude Certified Developer - Foundations (Anthropic), earned, issued 2026-12-02, expires 2027-12-02. Covers building, integrating and shipping production applications and agents on Claude using the Claude API, Claude Code, custom tools and MCP servers. Badge: https://www.credly.com/badges/c5cbae78-ba8c-4126-8acb-2be801d77abf/public_url",
  },
  {
    id: "cert-anthropic-courses",
    page: "Certifications",
    title: "Anthropic Academy course completions (Claude, MCP, agent skills)",
    tags: "course completion anthropic academy claude ai fluency capabilities limitations api model context protocol mcp agent skills claude code certificate 2026",
    text: "Five Anthropic course completion certificates: AI Fluency: AI Capabilities and Limitations (Nov 2026), Building with the Claude API (Nov 2026), Introduction to Model Context Protocol (MCP) (Nov 2026), Introduction to Agent Skills (Nov 2026) and Claude Code in Action (Dec 2026). Course completions don't expire. All five certificates are on the Certifications page.",
  },

  // ---------- Blog ----------
  {
    id: "blog-curious",
    page: "Blog",
    title: "Blog: The curiosity that drives me",
    tags: "blog story high school growth effort teamwork technology editing programming journey",
    text: "In high school Xy discovered more about himself: growing interest in technology, working with computers, editing videos and photos, and eventually programming. He had achievements and failures, and learned that results depend on the effort he gives and that teamwork (with different priorities and responsibility levels) taught him patience and responsibility.",
  },
  {
    id: "blog-next-step",
    page: "Blog",
    title: "Blog: Doing the next step",
    tags: "blog college career path future goals interests web development software ui ux devops ai",
    text: "In college, studying IT introduced him to programming, databases and web development. He is interested in web development, software development, UI/UX design, and areas like DevOps and artificial intelligence. He is still figuring out where he wants to end up and believes it's okay not to have everything figured out.",
  },
  {
    id: "blog-failing",
    page: "Blog",
    title: "Blog: Failing is learning (Java and AWS certification exams)",
    tags: "blog failure failed java certification specialist pearson vue aws ai ml machine learning engineer associate mla-c02 exam setback lesson",
    text: "In college Xy failed two certification exams: the Java Certification Specialist exam through Pearson VUE, and the AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam, which a friend gave him the chance to take. He was disappointed, but realized one failure is only a step in a longer journey: being a student isn't about getting everything right on the first try, and failure shows where to grow.",
  },
];
