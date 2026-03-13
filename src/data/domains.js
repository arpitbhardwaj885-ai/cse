const DOMAINS = {
  "ai-ml": {
    id: "ai-ml",
    name: "AI / Machine Learning",
    emoji: "🤖",
    tagline: "Build intelligent systems that learn from data",
    color: "#6c63ff",
    grad: "linear-gradient(135deg,#6c63ff,#a78bfa)",
    tags: ["Python", "TensorFlow", "Research"],
    keywords: ["math", "data", "algorithms", "patterns"],
    timeline: [
      {
        year: "Year 1 — Foundations",
        label: "Y1",
        heading: "Programming & Math Fundamentals",
        topics: ["Python Basics", "C++", "Data Structures", "Linear Algebra", "Statistics", "Probability", "Git & GitHub", "Problem Solving"]
      },
      {
        year: "Year 2 — Core ML",
        label: "Y2",
        heading: "Machine Learning & Data Science",
        topics: ["Supervised Learning", "Unsupervised Learning", "scikit-learn", "Pandas & NumPy", "Data Visualization", "Feature Engineering", "Model Evaluation", "SQL Basics"]
      },
      {
        year: "Year 3 — Deep Learning",
        label: "Y3",
        heading: "Deep Learning & Specializations",
        topics: ["Neural Networks", "TensorFlow / PyTorch", "CNNs & RNNs", "NLP & Transformers", "Computer Vision", "Reinforcement Learning", "MLOps", "Kaggle Competitions"]
      },
      {
        year: "Year 4 — Industry Ready",
        label: "Y4",
        heading: "Research, Internships & Portfolio",
        topics: ["Research Papers", "LLMs & Generative AI", "Internships", "Open Source Contributions", "Portfolio Projects", "Technical Interviews", "Publications"]
      }
    ],
    resources: [
      { name: "Andrew Ng ML Course", desc: "The gold standard ML course — covers supervised, unsupervised & more", url: "https://coursera.org/specializations/machine-learning-introduction", icon: "🎓", type: "course", difficulty: "Beginner–Intermediate" },
      { name: "Fast.ai Deep Learning", desc: "Practical deep learning for coders — top-down approach", url: "https://fast.ai", icon: "⚡", type: "course", difficulty: "Intermediate" },
      { name: "3Blue1Brown Neural Nets", desc: "Visual intuition for neural networks and backprop", url: "https://youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", icon: "📺", type: "video", difficulty: "Beginner" },
      { name: "Kaggle Learn", desc: "Hands-on micro-courses: ML, DL, NLP, Computer Vision", url: "https://kaggle.com/learn", icon: "🏆", type: "practice", difficulty: "All levels" },
      { name: "Deep Learning Book", desc: "Goodfellow et al — comprehensive deep learning textbook (free)", url: "https://deeplearningbook.org", icon: "📖", type: "docs", difficulty: "Advanced" },
      { name: "Google ML Certificate", desc: "TensorFlow Developer Certificate from Google", url: "https://tensorflow.org/certificate", icon: "🏅", type: "cert", difficulty: "Intermediate" },
      { name: "Hugging Face Course", desc: "Transformers, NLP and modern LLM techniques", url: "https://huggingface.co/learn", icon: "🤗", type: "course", difficulty: "Intermediate" },
      { name: "MIT 6.034 AI", desc: "MIT OpenCourseWare — complete AI course with lectures", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence", icon: "🎓", type: "video", difficulty: "Advanced" }
    ],
    careers: {
      roles: [
        { title: "ML Engineer", demand: "Very High" },
        { title: "AI Researcher", demand: "High" },
        { title: "Data Scientist", demand: "Very High" },
        { title: "NLP Engineer", demand: "High" },
        { title: "Computer Vision Engineer", demand: "High" },
        { title: "MLOps Engineer", demand: "Growing" }
      ],
      salaryEntry: "₹8L – ₹18L",
      salaryMid: "₹20L – ₹40L",
      salaryExp: "₹50L+"
    },
    projects: [
      { name: "ChatBot with NLP", desc: "Build a domain-specific chatbot using intent recognition and Rasa or Langchain", level: "intermediate", tech: ["Python", "Rasa", "NLP"] },
      { name: "Image Classification System", desc: "Train a CNN to classify images — deploy with Flask API and React UI", level: "intermediate", tech: ["PyTorch", "CNN", "Flask"] },
      { name: "Recommendation Engine", desc: "Netflix-style collaborative filtering recommendation system", level: "advanced", tech: ["Python", "scikit-learn", "MongoDB"] },
      { name: "Sentiment Analyzer", desc: "Real-time tweet sentiment analysis with BERT", level: "intermediate", tech: ["HuggingFace", "BERT", "Twitter API"] },
      { name: "Number Plate Detector", desc: "YOLO-based real-time vehicle number plate detection", level: "advanced", tech: ["YOLO", "OpenCV", "Python"] },
      { name: "Stock Predictor", desc: "LSTM-based time series model for stock price forecasting", level: "advanced", tech: ["Keras", "LSTM", "pandas"] }
    ]
  },
  "cybersecurity": {
    id: "cybersecurity",
    name: "Cybersecurity",
    emoji: "🛡️",
    tagline: "Protect systems and networks from digital threats",
    color: "#ef4444",
    grad: "linear-gradient(135deg,#ef4444,#f97316)",
    tags: ["Ethical Hacking", "Networks", "Forensics"],
    keywords: ["security", "hacking", "networks", "defense"],
    timeline: [
      { year: "Year 1 — Foundations", label: "Y1", heading: "Networking & OS Fundamentals", topics: ["Linux Basics", "Networking (TCP/IP)", "OSI Model", "Windows Admin", "Python Scripting", "Bash", "Git", "Basic Cryptography"] },
      { year: "Year 2 — Core Security", label: "Y2", heading: "Security Concepts & Tools", topics: ["OWASP Top 10", "Nmap", "Wireshark", "Metasploit", "Burp Suite", "CTF Challenges", "Vulnerability Assessment", "Security+ Prep"] },
      { year: "Year 3 — Specialization", label: "Y3", heading: "Ethical Hacking & Forensics", topics: ["Penetration Testing", "Web App Security", "Malware Analysis", "Digital Forensics", "SOC Operations", "SIEM Tools", "Bug Bounty", "OSCP Prep"] },
      { year: "Year 4 — Industry", label: "Y4", heading: "Certifications & Real Projects", topics: ["CEH / OSCP", "Bug Bounty Programs", "Internships", "Security Research", "CTF Wins", "Portfolio", "Interview Prep"] }
    ],
    resources: [
      { name: "TryHackMe", desc: "Gamified hands-on cybersecurity learning — perfect for beginners", url: "https://tryhackme.com", icon: "🎮", type: "practice", difficulty: "Beginner" },
      { name: "Hack The Box", desc: "Advanced penetration testing practice with real machines", url: "https://hackthebox.com", icon: "📦", type: "practice", difficulty: "Advanced" },
      { name: "CS50 Cybersecurity", desc: "Harvard's intro to cybersecurity — free and comprehensive", url: "https://cs50.harvard.edu/cybersecurity", icon: "🏛️", type: "course", difficulty: "Beginner" },
      { name: "Professor Messer Security+", desc: "Free CompTIA Security+ study materials and videos", url: "https://professormesser.com", icon: "📺", type: "video", difficulty: "Intermediate" },
      { name: "OWASP WebGoat", desc: "Deliberately vulnerable web app for learning security", url: "https://owasp.org/www-project-webgoat", icon: "🕷️", type: "practice", difficulty: "Intermediate" },
      { name: "Google Cybersecurity Cert", desc: "Google's professional cybersecurity certificate on Coursera", url: "https://coursera.org/professional-certificates/google-cybersecurity", icon: "🏅", type: "cert", difficulty: "Beginner" },
      { name: "PicoCTF", desc: "Carnegie Mellon CTF challenges for students", url: "https://picoctf.org", icon: "🚩", type: "practice", difficulty: "Beginner" },
      { name: "Cybrary", desc: "Free cybersecurity courses including SOC, forensics, hacking", url: "https://cybrary.it", icon: "📚", type: "course", difficulty: "All levels" }
    ],
    careers: {
      roles: [
        { title: "Security Analyst", demand: "Very High" },
        { title: "Penetration Tester", demand: "High" },
        { title: "SOC Analyst", demand: "Very High" },
        { title: "Incident Responder", demand: "High" },
        { title: "Security Engineer", demand: "High" },
        { title: "Bug Bounty Hunter", demand: "Freelance" }
      ],
      salaryEntry: "₹5L – ₹12L",
      salaryMid: "₹15L – ₹35L",
      salaryExp: "₹45L+"
    },
    projects: [
      { name: "Network Intrusion Detection", desc: "Build a Snort/Suricata-based IDS to detect suspicious traffic patterns", level: "advanced", tech: ["Python", "Snort", "Wireshark"] },
      { name: "Password Strength Analyzer", desc: "Web app that checks passwords against known breach databases", level: "beginner", tech: ["Python", "Have I Been Pwned API", "Flask"] },
      { name: "Web Vulnerability Scanner", desc: "Build a tool that scans websites for OWASP Top 10 vulnerabilities", level: "intermediate", tech: ["Python", "BeautifulSoup", "requests"] },
      { name: "Keylogger (Educational)", desc: "Ethical keylogger to understand malware behavior in sandboxed env", level: "intermediate", tech: ["Python", "pynput", "Encryption"] },
      { name: "CTF Platform", desc: "Mini Capture-the-Flag platform for college competitions", level: "advanced", tech: ["Docker", "Node.js", "PostgreSQL"] }
    ]
  },
  "fullstack": {
    id: "fullstack",
    name: "Full Stack Development",
    emoji: "💻",
    tagline: "Build complete web applications from frontend to backend",
    color: "#0ea5e9",
    grad: "linear-gradient(135deg,#0ea5e9,#6c63ff)",
    tags: ["React", "Node.js", "Databases"],
    keywords: ["websites", "apps", "frontend", "backend"],
    timeline: [
      { year: "Year 1 — Web Basics", label: "Y1", heading: "HTML, CSS & JavaScript", topics: ["HTML5 & CSS3", "Responsive Design", "JavaScript ES6+", "DOM Manipulation", "Git & GitHub", "Command Line", "VS Code", "Bootstrap"] },
      { year: "Year 2 — Frameworks", label: "Y2", heading: "React + Node.js + Databases", topics: ["React.js", "State Management", "Node.js", "Express.js", "REST APIs", "MongoDB / PostgreSQL", "JWT Auth", "Deployment Basics"] },
      { year: "Year 3 — Advanced", label: "Y3", heading: "Full Stack Projects & DevOps", topics: ["Next.js", "TypeScript", "Docker", "CI/CD", "Redis", "GraphQL", "System Design", "Testing (Jest)"] },
      { year: "Year 4 — Production", label: "Y4", heading: "Build, Ship & Get Hired", topics: ["3+ Full Projects", "Open Source", "System Design Interviews", "DSA Practice", "Internships", "Freelancing", "Portfolio Website"] }
    ],
    resources: [
      { name: "freeCodeCamp", desc: "Full-stack web development curriculum — completely free", url: "https://freecodecamp.org", icon: "🔥", type: "course", difficulty: "Beginner" },
      { name: "The Odin Project", desc: "Full-stack curriculum with projects — HTML to React to Node", url: "https://theodinproject.com", icon: "⚔️", type: "course", difficulty: "Beginner–Intermediate" },
      { name: "CS50 Web Programming", desc: "Harvard's web programming with Python and JavaScript", url: "https://cs50.harvard.edu/web", icon: "🏛️", type: "course", difficulty: "Intermediate" },
      { name: "React Docs (Official)", desc: "Official React documentation with interactive examples", url: "https://react.dev", icon: "⚛️", type: "docs", difficulty: "Intermediate" },
      { name: "Node.js Documentation", desc: "Official Node.js docs and guides", url: "https://nodejs.org/docs", icon: "🟢", type: "docs", difficulty: "Intermediate" },
      { name: "Traversy Media YouTube", desc: "Top web dev YouTube channel — projects from scratch", url: "https://youtube.com/@TraversyMedia", icon: "📺", type: "video", difficulty: "All levels" },
      { name: "Meta Frontend Certificate", desc: "Meta's professional front-end developer certification", url: "https://coursera.org/professional-certificates/meta-front-end-developer", icon: "🏅", type: "cert", difficulty: "Intermediate" },
      { name: "MongoDB University", desc: "Free MongoDB courses and certifications", url: "https://university.mongodb.com", icon: "🍃", type: "cert", difficulty: "Beginner" }
    ],
    careers: {
      roles: [
        { title: "Frontend Developer", demand: "Very High" },
        { title: "Backend Developer", demand: "Very High" },
        { title: "Full Stack Developer", demand: "Very High" },
        { title: "React Developer", demand: "High" },
        { title: "Node.js Developer", demand: "High" },
        { title: "SDE-1 / SDE-2", demand: "Very High" }
      ],
      salaryEntry: "₹6L – ₹15L",
      salaryMid: "₹18L – ₹40L",
      salaryExp: "₹50L+"
    },
    projects: [
      { name: "Full Stack E-commerce", desc: "Complete MERN stack online store with payments, auth, admin panel", level: "advanced", tech: ["React", "Node.js", "MongoDB", "Stripe"] },
      { name: "Real-time Chat App", desc: "WhatsApp-style chat with WebSockets, rooms, and file sharing", level: "intermediate", tech: ["Socket.io", "React", "Express"] },
      { name: "Social Media Clone", desc: "Instagram-like app with posts, stories, follow system", level: "advanced", tech: ["Next.js", "PostgreSQL", "Cloudinary"] },
      { name: "Task Management Tool", desc: "Trello-style drag-and-drop project management application", level: "intermediate", tech: ["React", "DnD Kit", "MongoDB"] },
      { name: "Blog CMS Platform", desc: "Ghost-like blogging platform with markdown editor and admin", level: "intermediate", tech: ["Next.js", "Prisma", "PostgreSQL"] }
    ]
  },
  "cloud": {
    id: "cloud",
    name: "Cloud Computing",
    emoji: "☁️",
    tagline: "Design and manage scalable cloud infrastructure",
    color: "#f59e0b",
    grad: "linear-gradient(135deg,#f59e0b,#ef4444)",
    tags: ["AWS", "Azure", "DevOps"],
    keywords: ["infrastructure", "servers", "scalability", "cloud"],
    timeline: [
      { year: "Year 1 — Basics", label: "Y1", heading: "Networking & Linux Fundamentals", topics: ["Linux Command Line", "Networking Basics", "Virtualization", "Python Scripting", "Bash Scripting", "Git", "Cloud Concepts", "AWS Free Tier"] },
      { year: "Year 2 — Core Cloud", label: "Y2", heading: "AWS / Azure / GCP Services", topics: ["EC2, S3, RDS", "IAM & Security", "VPC Networking", "Load Balancers", "Auto Scaling", "CloudFormation", "Azure Fundamentals", "Cost Optimization"] },
      { year: "Year 3 — Advanced", label: "Y3", heading: "Kubernetes, Terraform & Serverless", topics: ["Docker & Kubernetes", "Terraform IaC", "Serverless (Lambda)", "Microservices", "CI/CD Pipelines", "Monitoring (Grafana)", "Service Mesh", "Multi-cloud"] },
      { year: "Year 4 — Certifications", label: "Y4", heading: "Certified & Job Ready", topics: ["AWS Solutions Architect", "Azure Administrator", "GCP Professional", "Internships", "Capstone Projects", "FinOps", "Architecture Design"] }
    ],
    resources: [
      { name: "AWS Skill Builder", desc: "Official AWS training — hundreds of free digital courses", url: "https://skillbuilder.aws", icon: "☁️", type: "course", difficulty: "All levels" },
      { name: "Google Cloud Skills Boost", desc: "Hands-on labs and learning paths for GCP", url: "https://cloudskillsboost.google", icon: "🔵", type: "practice", difficulty: "All levels" },
      { name: "AWS Solutions Architect", desc: "Coursera AWS certification prep by Amazon", url: "https://coursera.org/professional-certificates/aws-cloud-solutions-architect", icon: "🏅", type: "cert", difficulty: "Intermediate" },
      { name: "Azure Fundamentals (AZ-900)", desc: "Microsoft's official Azure certification for beginners", url: "https://learn.microsoft.com/en-us/certifications/azure-fundamentals", icon: "🔷", type: "cert", difficulty: "Beginner" },
      { name: "TechWorld with Nana", desc: "Best YouTube channel for Docker, Kubernetes, DevOps", url: "https://youtube.com/@TechWorldwithNana", icon: "📺", type: "video", difficulty: "Intermediate" },
      { name: "Terraform Documentation", desc: "Official HashiCorp Terraform docs and tutorials", url: "https://developer.hashicorp.com/terraform", icon: "🏗️", type: "docs", difficulty: "Intermediate" },
      { name: "A Cloud Guru", desc: "Cloud certification courses for AWS, Azure, GCP", url: "https://acloudguru.com", icon: "🎓", type: "course", difficulty: "All levels" },
      { name: "Kubernetes Official Docs", desc: "Comprehensive Kubernetes documentation and tutorials", url: "https://kubernetes.io/docs", icon: "⎈", type: "docs", difficulty: "Advanced" }
    ],
    careers: {
      roles: [
        { title: "Cloud Engineer", demand: "Very High" },
        { title: "Solutions Architect", demand: "High" },
        { title: "DevOps Engineer", demand: "Very High" },
        { title: "Site Reliability Engineer", demand: "High" },
        { title: "Cloud Security Engineer", demand: "Growing" },
        { title: "FinOps Engineer", demand: "Growing" }
      ],
      salaryEntry: "₹7L – ₹16L",
      salaryMid: "₹20L – ₹45L",
      salaryExp: "₹60L+"
    },
    projects: [
      { name: "3-Tier AWS Architecture", desc: "Deploy a scalable web app with EC2, RDS, S3, ALB, Auto Scaling", level: "intermediate", tech: ["AWS", "EC2", "RDS", "S3"] },
      { name: "Serverless API", desc: "Build REST API using AWS Lambda, API Gateway, DynamoDB", level: "intermediate", tech: ["Lambda", "API Gateway", "DynamoDB"] },
      { name: "Kubernetes Cluster", desc: "Deploy microservices on EKS with Helm charts and monitoring", level: "advanced", tech: ["Kubernetes", "EKS", "Helm", "Prometheus"] },
      { name: "Infrastructure as Code", desc: "Provision entire AWS infrastructure using Terraform modules", level: "advanced", tech: ["Terraform", "AWS", "GitHub Actions"] }
    ]
  },
  "devops": {
    id: "devops",
    name: "DevOps",
    emoji: "⚙️",
    tagline: "Bridge development and operations with automation",
    color: "#10b981",
    grad: "linear-gradient(135deg,#10b981,#0ea5e9)",
    tags: ["CI/CD", "Docker", "Automation"],
    keywords: ["automation", "deployment", "pipelines", "operations"],
    timeline: [
      { year: "Year 1 — Foundations", label: "Y1", heading: "Linux, Scripting & Version Control", topics: ["Linux Administration", "Bash Scripting", "Python", "Git & GitHub", "Networking Fundamentals", "System Administration", "Vim / Nano", "Package Management"] },
      { year: "Year 2 — Core Tools", label: "Y2", heading: "Docker, CI/CD & Monitoring", topics: ["Docker & Compose", "Jenkins / GitHub Actions", "Ansible", "Nginx", "MySQL / PostgreSQL", "ELK Stack", "Grafana & Prometheus", "Agile / Scrum"] },
      { year: "Year 3 — Advanced", label: "Y3", heading: "Kubernetes, Terraform & GitOps", topics: ["Kubernetes", "Terraform", "ArgoCD / Flux", "Vault (Secrets)", "Service Mesh (Istio)", "Chaos Engineering", "Security Scanning", "FinOps"] },
      { year: "Year 4 — Expert", label: "Y4", heading: "Platform Engineering & SRE", topics: ["Platform Engineering", "SRE Practices", "SLO/SLA/SLI", "Certifications", "Open Source", "Lead Projects", "Interviews"] }
    ],
    resources: [
      { name: "KodeKloud", desc: "Best hands-on DevOps labs — Docker, K8s, Ansible, Terraform", url: "https://kodekloud.com", icon: "🧪", type: "practice", difficulty: "All levels" },
      { name: "GitHub Actions Docs", desc: "Official GitHub Actions documentation with workflow examples", url: "https://docs.github.com/actions", icon: "🐙", type: "docs", difficulty: "Intermediate" },
      { name: "Docker Official Course", desc: "Docker's official beginner and intermediate training", url: "https://docker.com/101-tutorial", icon: "🐳", type: "course", difficulty: "Beginner" },
      { name: "TechWorld with Nana", desc: "DevOps bootcamp and tool-specific courses on YouTube", url: "https://youtube.com/@TechWorldwithNana", icon: "📺", type: "video", difficulty: "Intermediate" },
      { name: "Linux Foundation Certs", desc: "CKA, CKAD, KCSA — Kubernetes certifications", url: "https://training.linuxfoundation.org", icon: "🏅", type: "cert", difficulty: "Advanced" },
      { name: "Ansible Documentation", desc: "Official Ansible docs — playbooks, roles, galaxy", url: "https://docs.ansible.com", icon: "🔴", type: "docs", difficulty: "Intermediate" },
      { name: "DevOps Roadmap", desc: "Comprehensive community-driven DevOps roadmap", url: "https://roadmap.sh/devops", icon: "🗺️", type: "docs", difficulty: "All levels" },
      { name: "Google SRE Book", desc: "Google's Site Reliability Engineering book — free online", url: "https://sre.google/sre-book/table-of-contents", icon: "📖", type: "docs", difficulty: "Advanced" }
    ],
    careers: {
      roles: [
        { title: "DevOps Engineer", demand: "Very High" },
        { title: "Site Reliability Engineer", demand: "High" },
        { title: "Platform Engineer", demand: "Growing" },
        { title: "Build & Release Engineer", demand: "High" },
        { title: "Cloud DevOps Engineer", demand: "Very High" },
        { title: "Automation Engineer", demand: "High" }
      ],
      salaryEntry: "₹7L – ₹15L",
      salaryMid: "₹20L – ₹40L",
      salaryExp: "₹55L+"
    },
    projects: [
      { name: "CI/CD Pipeline", desc: "End-to-end pipeline: GitHub → Jenkins → Docker → K8s deployment", level: "intermediate", tech: ["Jenkins", "Docker", "Kubernetes", "GitHub"] },
      { name: "Infrastructure Monitoring", desc: "Full observability stack: Prometheus, Grafana, Alertmanager", level: "intermediate", tech: ["Prometheus", "Grafana", "Docker"] },
      { name: "GitOps with ArgoCD", desc: "GitOps-based continuous deployment with ArgoCD on EKS", level: "advanced", tech: ["ArgoCD", "Kubernetes", "AWS EKS"] },
      { name: "Multi-env Terraform", desc: "Terraform modules for dev/staging/prod environments on AWS", level: "advanced", tech: ["Terraform", "AWS", "Workspaces"] }
    ]
  },
  "blockchain": {
    id: "blockchain",
    name: "Blockchain",
    emoji: "⛓️",
    tagline: "Build decentralized applications and smart contracts",
    color: "#8b5cf6",
    grad: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    tags: ["Solidity", "Web3", "DeFi"],
    keywords: ["decentralized", "crypto", "contracts", "web3"],
    timeline: [
      { year: "Year 1 — Fundamentals", label: "Y1", heading: "CS + Blockchain Basics", topics: ["Python / JavaScript", "Data Structures", "Cryptography Basics", "Blockchain Concepts", "Bitcoin Whitepaper", "Ethereum Basics", "Git", "Web Development"] },
      { year: "Year 2 — Smart Contracts", label: "Y2", heading: "Solidity & Web3 Development", topics: ["Solidity", "Hardhat / Truffle", "Web3.js / Ethers.js", "MetaMask", "ERC-20 / ERC-721", "OpenZeppelin", "IPFS", "DApp Frontend"] },
      { year: "Year 3 — DeFi & NFTs", label: "Y3", heading: "DeFi, NFTs & Layer 2", topics: ["Uniswap / Aave Protocol", "NFT Marketplaces", "Layer 2 (Polygon)", "Cross-chain Bridges", "Smart Contract Auditing", "DAO Development", "Tokenomics", "ZK-proofs"] },
      { year: "Year 4 — Build & Launch", label: "Y4", heading: "Launch Products & Get Hired", topics: ["Launch DApp", "Security Audits", "Blockchain Internships", "Hackathons (ETHIndia)", "Certifications", "Portfolio", "Web3 Communities"] }
    ],
    resources: [
      { name: "CryptoZombies", desc: "Learn Solidity by building a zombie game — best beginner resource", url: "https://cryptozombies.io", icon: "🧟", type: "practice", difficulty: "Beginner" },
      { name: "Ethereum Docs", desc: "Official Ethereum developer documentation", url: "https://ethereum.org/developers", icon: "🔷", type: "docs", difficulty: "Intermediate" },
      { name: "Alchemy University", desc: "Free blockchain development bootcamp with projects", url: "https://university.alchemy.com", icon: "⚗️", type: "course", difficulty: "Intermediate" },
      { name: "Patrick Collins YouTube", desc: "Full blockchain development courses — Solidity, Python, JS", url: "https://youtube.com/@PatrickAlphaC", icon: "📺", type: "video", difficulty: "Intermediate" },
      { name: "OpenZeppelin Docs", desc: "Secure smart contract library and security standards", url: "https://docs.openzeppelin.com", icon: "🔒", type: "docs", difficulty: "Intermediate" },
      { name: "Chainlink Documentation", desc: "Oracles, VRF, Automation — real-world data for smart contracts", url: "https://docs.chain.link", icon: "🔗", type: "docs", difficulty: "Intermediate" },
      { name: "Cyfrin Updraft", desc: "Free smart contract security and auditing courses", url: "https://updraft.cyfrin.io", icon: "🎓", type: "course", difficulty: "Advanced" },
      { name: "ETHIndia Hackathons", desc: "India's largest Ethereum hackathon — great for networking", url: "https://ethindia.co", icon: "🏆", type: "practice", difficulty: "All levels" }
    ],
    careers: {
      roles: [
        { title: "Blockchain Developer", demand: "High" },
        { title: "Smart Contract Engineer", demand: "High" },
        { title: "Web3 Frontend Dev", demand: "Growing" },
        { title: "DeFi Analyst", demand: "Growing" },
        { title: "NFT Developer", demand: "Medium" },
        { title: "Blockchain Security Auditor", demand: "High" }
      ],
      salaryEntry: "₹8L – ₹20L",
      salaryMid: "₹25L – ₹60L",
      salaryExp: "₹80L+ (often in crypto)"
    },
    projects: [
      { name: "ERC-20 Token", desc: "Launch your own cryptocurrency with governance and vesting", level: "beginner", tech: ["Solidity", "Hardhat", "OpenZeppelin"] },
      { name: "NFT Marketplace", desc: "OpenSea-style NFT minting, listing, and trading platform", level: "advanced", tech: ["Solidity", "React", "IPFS", "Ethers.js"] },
      { name: "DeFi Lending Protocol", desc: "Simplified Aave-like lending/borrowing smart contract system", level: "advanced", tech: ["Solidity", "Chainlink", "Hardhat"] },
      { name: "DAO Governance", desc: "Decentralized voting and proposal system for an organization", level: "intermediate", tech: ["Solidity", "OpenZeppelin Governor", "React"] }
    ]
  },
  "mobile": {
    id: "mobile",
    name: "Mobile App Development",
    emoji: "📱",
    tagline: "Create apps for billions of mobile users worldwide",
    color: "#06b6d4",
    grad: "linear-gradient(135deg,#06b6d4,#6c63ff)",
    tags: ["Flutter", "React Native", "iOS/Android"],
    keywords: ["apps", "mobile", "ios", "android"],
    timeline: [
      { year: "Year 1 — Foundations", label: "Y1", heading: "Programming & Mobile Basics", topics: ["Dart / JavaScript", "Flutter Basics", "Android Studio", "Xcode Basics", "OOP Concepts", "Git", "UI Design Principles", "APIs Basics"] },
      { year: "Year 2 — Core Dev", label: "Y2", heading: "Flutter / React Native Deep Dive", topics: ["Flutter Widgets", "State Management (Riverpod)", "Firebase", "REST API Integration", "Local Storage", "Animations", "Push Notifications", "App Store Concepts"] },
      { year: "Year 3 — Advanced", label: "Y3", heading: "Native Features & Publishing", topics: ["Platform Channels", "ML Kit", "ARCore / ARKit", "Stripe Payments", "App Performance", "Testing (Flutter Test)", "CI/CD (Codemagic)", "Play Store / App Store Deploy"] },
      { year: "Year 4 — Launch & Jobs", label: "Y4", heading: "Published Apps & Portfolio", topics: ["3+ Published Apps", "Freelance Projects", "Flutter Community", "Internships", "Interview Prep", "DSA", "Open Source"] }
    ],
    resources: [
      { name: "Flutter Official Docs", desc: "Complete Flutter documentation with code labs and samples", url: "https://docs.flutter.dev", icon: "💙", type: "docs", difficulty: "Beginner" },
      { name: "Flutter & Dart - Udemy", desc: "Angela Yu's complete Flutter & Dart bootcamp", url: "https://udemy.com/course/flutter-bootcamp-with-dart", icon: "🎓", type: "course", difficulty: "Beginner" },
      { name: "React Native Docs", desc: "Official React Native documentation and guides", url: "https://reactnative.dev/docs/getting-started", icon: "⚛️", type: "docs", difficulty: "Intermediate" },
      { name: "Firebase for Flutter", desc: "Integrate authentication, Firestore, storage in Flutter", url: "https://firebase.google.com/docs/flutter/setup", icon: "🔥", type: "docs", difficulty: "Intermediate" },
      { name: "Reso Coder YouTube", desc: "Advanced Flutter patterns — BLoC, Clean Architecture, Testing", url: "https://youtube.com/@ResoCoder", icon: "📺", type: "video", difficulty: "Advanced" },
      { name: "Google Associate Android Dev", desc: "Google's Android developer certification", url: "https://developers.google.com/certification/associate-android-developer", icon: "🏅", type: "cert", difficulty: "Intermediate" },
      { name: "MIT App Inventor", desc: "Visual app builder for beginners to understand mobile dev", url: "https://appinventor.mit.edu", icon: "🎨", type: "practice", difficulty: "Beginner" },
      { name: "Flutter Community Medium", desc: "In-depth articles from Flutter community on Medium", url: "https://medium.com/flutter", icon: "📝", type: "docs", difficulty: "All levels" }
    ],
    careers: {
      roles: [
        { title: "Flutter Developer", demand: "Very High" },
        { title: "React Native Developer", demand: "High" },
        { title: "iOS Developer", demand: "High" },
        { title: "Android Developer", demand: "High" },
        { title: "Mobile UI Engineer", demand: "Growing" },
        { title: "Cross-platform Dev", demand: "Very High" }
      ],
      salaryEntry: "₹5L – ₹14L",
      salaryMid: "₹18L – ₹35L",
      salaryExp: "₹45L+"
    },
    projects: [
      { name: "Food Delivery App", desc: "Swiggy-like app with real-time tracking, payments, restaurants", level: "advanced", tech: ["Flutter", "Firebase", "Google Maps"] },
      { name: "Fitness Tracker", desc: "Health app with step counter, workouts, progress charts", level: "intermediate", tech: ["Flutter", "SQLite", "Sensors"] },
      { name: "E-commerce App", desc: "Complete shopping app with cart, wishlist, payment gateway", level: "intermediate", tech: ["React Native", "Stripe", "Redux"] },
      { name: "Chat App", desc: "WhatsApp clone with real-time messaging, media sharing, groups", level: "intermediate", tech: ["Flutter", "Firebase", "WebRTC"] }
    ]
  },
  "uiux": {
    id: "uiux",
    name: "UI/UX Design",
    emoji: "🎨",
    tagline: "Craft beautiful, user-centered digital experiences",
    color: "#ec4899",
    grad: "linear-gradient(135deg,#ec4899,#f59e0b)",
    tags: ["Figma", "User Research", "Prototyping"],
    keywords: ["design", "creative", "visual", "user"],
    timeline: [
      { year: "Year 1 — Design Basics", label: "Y1", heading: "Design Principles & Figma", topics: ["Design Thinking", "Color Theory", "Typography", "Figma Basics", "UI Principles", "Wireframing", "Adobe XD", "Accessibility"] },
      { year: "Year 2 — UX Research", label: "Y2", heading: "User Research & Prototyping", topics: ["User Research Methods", "Interviews & Surveys", "Persona Creation", "User Journey Maps", "Prototyping", "Usability Testing", "Information Architecture", "Design Systems"] },
      { year: "Year 3 — Specialization", label: "Y3", heading: "Motion Design & Design Systems", topics: ["Motion Design (Principle)", "Micro-interactions", "Design Systems (Figma)", "Lottie Animations", "Framer", "Developer Handoff", "Advanced Figma", "Brand Identity"] },
      { year: "Year 4 — Portfolio & Jobs", label: "Y4", heading: "Build Portfolio & Get Hired", topics: ["5+ Case Studies", "Dribbble / Behance", "Freelancing", "Internships", "Portfolio Website", "Design Challenges", "Job Applications"] }
    ],
    resources: [
      { name: "Google UX Design Cert", desc: "Google's professional UX design certificate — 6 courses", url: "https://coursera.org/professional-certificates/google-ux-design", icon: "🏅", type: "cert", difficulty: "Beginner" },
      { name: "Figma Official Learn", desc: "Free Figma learning resources and design systems courses", url: "https://figma.com/resources/learn-design", icon: "🎨", type: "course", difficulty: "Beginner" },
      { name: "Nielsen Norman Group", desc: "World's leading UX research organization — articles and reports", url: "https://nngroup.com/articles", icon: "📖", type: "docs", difficulty: "Intermediate" },
      { name: "Refactoring UI", desc: "Design tips for developers — from the Tailwind CSS creators", url: "https://refactoringui.com", icon: "✨", type: "docs", difficulty: "Intermediate" },
      { name: "DesignWithAryan", desc: "Top Indian UX/UI YouTube channel with real case studies", url: "https://youtube.com/@DesignWithAryan", icon: "📺", type: "video", difficulty: "All levels" },
      { name: "Dribbble", desc: "Design inspiration and portfolio platform for designers", url: "https://dribbble.com", icon: "🏀", type: "practice", difficulty: "All levels" },
      { name: "UX Collective Medium", desc: "Best UX writing on Medium — research, case studies, trends", url: "https://uxdesign.cc", icon: "📝", type: "docs", difficulty: "All levels" },
      { name: "Interaction Design Foundation", desc: "Structured UX courses — personas, IA, usability testing", url: "https://interaction-design.org", icon: "🎓", type: "course", difficulty: "Beginner–Intermediate" }
    ],
    careers: {
      roles: [
        { title: "UI Designer", demand: "High" },
        { title: "UX Researcher", demand: "Growing" },
        { title: "Product Designer", demand: "Very High" },
        { title: "Interaction Designer", demand: "High" },
        { title: "UX Writer", demand: "Growing" },
        { title: "Design System Lead", demand: "Growing" }
      ],
      salaryEntry: "₹4L – ₹12L",
      salaryMid: "₹15L – ₹30L",
      salaryExp: "₹40L+"
    },
    projects: [
      { name: "Mobile Banking App", desc: "Complete UX redesign of a banking app with research, wireframes, prototype", level: "intermediate", tech: ["Figma", "User Research", "Prototyping"] },
      { name: "Design System", desc: "Build a complete design system with components, tokens, docs", level: "advanced", tech: ["Figma", "Auto Layout", "Variables"] },
      { name: "E-commerce Redesign", desc: "UX audit and redesign of existing e-commerce site with before/after", level: "beginner", tech: ["Figma", "Heuristic Analysis", "A/B Testing"] },
      { name: "SaaS Dashboard", desc: "Data-heavy analytics dashboard design with accessibility compliance", level: "advanced", tech: ["Figma", "Data Viz", "WCAG 2.1"] }
    ]
  },
  "data-science": {
    id: "data-science",
    name: "AI & Data Science",
    emoji: "📊",
    tagline: "Extract insights from data to drive business decisions",
    color: "#14b8a6",
    grad: "linear-gradient(135deg,#14b8a6,#6c63ff)",
    tags: ["Python", "SQL", "Analytics"],
    keywords: ["data", "analysis", "statistics", "insights"],
    timeline: [
      { year: "Year 1 — Foundations", label: "Y1", heading: "Math, Statistics & Python", topics: ["Python", "Statistics", "Probability", "Linear Algebra", "Excel & Google Sheets", "SQL Basics", "Data Wrangling", "Descriptive Statistics"] },
      { year: "Year 2 — Analytics", label: "Y2", heading: "Data Analysis & Visualization", topics: ["Pandas & NumPy", "Matplotlib & Seaborn", "Plotly / Tableau", "A/B Testing", "Hypothesis Testing", "Advanced SQL", "Power BI", "Business Analytics"] },
      { year: "Year 3 — ML + Big Data", label: "Y3", heading: "Machine Learning & Big Data", topics: ["scikit-learn", "Feature Engineering", "Model Deployment", "Apache Spark", "Hadoop Basics", "Time Series Analysis", "NLP Basics", "Cloud Data Services"] },
      { year: "Year 4 — Specialization", label: "Y4", heading: "Advanced Analytics & Industry", topics: ["MLOps", "Causal Inference", "Experimentation Platforms", "Internships", "Competitions (Kaggle)", "Publications", "Portfolio"] }
    ],
    resources: [
      { name: "DataCamp", desc: "Interactive data science courses — Python, R, SQL, Power BI", url: "https://datacamp.com", icon: "📊", type: "course", difficulty: "Beginner" },
      { name: "Kaggle Learn", desc: "Free micro-courses: Pandas, ML, SQL, feature engineering", url: "https://kaggle.com/learn", icon: "🏆", type: "practice", difficulty: "All levels" },
      { name: "IBM Data Science Cert", desc: "IBM's professional data science certification on Coursera", url: "https://coursera.org/professional-certificates/ibm-data-science", icon: "🏅", type: "cert", difficulty: "Beginner" },
      { name: "StatQuest YouTube", desc: "Best statistics and ML concepts explained visually", url: "https://youtube.com/@statquest", icon: "📺", type: "video", difficulty: "Beginner–Intermediate" },
      { name: "Towards Data Science", desc: "Top Medium publication for data science articles and tutorials", url: "https://towardsdatascience.com", icon: "📝", type: "docs", difficulty: "All levels" },
      { name: "Google Advanced Data Analytics", desc: "Google's advanced data analytics certificate with Python & R", url: "https://coursera.org/professional-certificates/google-advanced-data-analytics", icon: "🏅", type: "cert", difficulty: "Intermediate" },
      { name: "Mode Analytics SQL", desc: "Free SQL tutorials with real datasets and exercises", url: "https://mode.com/sql-tutorial", icon: "🗄️", type: "practice", difficulty: "Beginner" },
      { name: "Storytelling with Data", desc: "Book and blog on data visualization best practices", url: "https://storytellingwithdata.com", icon: "📖", type: "docs", difficulty: "Intermediate" }
    ],
    careers: {
      roles: [
        { title: "Data Analyst", demand: "Very High" },
        { title: "Business Intelligence Analyst", demand: "High" },
        { title: "Data Scientist", demand: "Very High" },
        { title: "Data Engineer", demand: "Very High" },
        { title: "Analytics Engineer", demand: "Growing" },
        { title: "ML Engineer", demand: "High" }
      ],
      salaryEntry: "₹6L – ₹14L",
      salaryMid: "₹18L – ₹38L",
      salaryExp: "₹50L+"
    },
    projects: [
      { name: "Sales Analytics Dashboard", desc: "End-to-end Tableau/Power BI dashboard with SQL data pipeline", level: "beginner", tech: ["SQL", "Power BI", "Python"] },
      { name: "Customer Churn Prediction", desc: "ML model to predict customer churn with Explainability (SHAP)", level: "intermediate", tech: ["Python", "scikit-learn", "SHAP"] },
      { name: "COVID-19 Data Analysis", desc: "Comprehensive geospatial and time series analysis of pandemic data", level: "beginner", tech: ["Python", "Pandas", "Plotly", "Folium"] },
      { name: "Recommendation System", desc: "Collaborative filtering movie/product recommender with API", level: "advanced", tech: ["Python", "Surprise", "FastAPI"] }
    ]
  }
};
