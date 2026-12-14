/* ==========================================================================
   PORTFOLIO DATA — Yeabsira.dev
   Structured configuration for Engineering Pillars, Projects, and Skills
   ========================================================================== */

window.PORTFOLIO_DATA = {
  pillars: [
    {
      id: "fullstack",
      icon: "layers",
      title: "Full-Stack Web Systems",
      description:
        "End-to-end applications engineered from responsive client interfaces to resilient production APIs."
    },
    {
      id: "database",
      icon: "database",
      title: "Database & API Architecture",
      description:
        "Relational & NoSQL schema design, role-based authentication, and clean, predictable REST endpoints."
    },
    {
      id: "interface",
      icon: "layout",
      title: "Interface Craft",
      description:
        "Accessible, mobile-first layouts built with cohesive dark/light design systems and restrained motion."
    }
  ],

  projects: [
    {
      id: "restaurant-erp",
      featured: true,
      category: "ERP",
      title: "Restaurant Management System",
      summary:
        "End-to-end restaurant operations platform handling live order workflows, inventory tracking, and staff scheduling.",
      image: "assets/Restaurant.jpg",
      imageAlt: "Restaurant Management System interface preview",
      stack: ["Node.js", "React", "Express", "MySQL"],
      githubUrl: "https://github.com/yab147/Restaurant-Management-system.git",
      liveUrl: "",
      caseStudy: {
        overview:
          "Designed to replace fragmented spreadsheets and manual kitchen tickets with a unified operational hub. The system coordinates front-of-house table orders, kitchen fulfillment states, stock depletion, and shift rosters in real time.",
        features: [
          "Live order lifecycle tracking from table placement to kitchen prep and billing.",
          "Automated inventory deduction tied to menu recipes with low-stock alerts.",
          "Role-based staff scheduling and shift management for managers and floor teams.",
          "Normalized MySQL schema ensuring transactional integrity across orders and stock."
        ],
        architecture:
          "React single-page frontend communicating with a modular Express/Node.js REST API backed by MySQL relational tables and structured validation middleware."
      }
    },
    {
      id: "hotel-app",
      featured: false,
      category: "Web App",
      title: "Hotel Management System",
      summary:
        "Full-stack hospitality platform streamlining room reservations, guest profiles, and administrative operations.",
      image: "assets/Hotel.jpg",
      imageAlt: "Hotel Management System interface preview",
      stack: ["React", "Supabase", "Tailwind CSS"],
      githubUrl: "https://github.com/yab147/hotel-management-system.git",
      liveUrl: "https://hotel-management-system-eosin-six.vercel.app/profile",
      caseStudy: {
        overview:
          "A modern hospitality management interface built to simplify front-desk operations, room availability tracking, and guest check-in/check-out workflows with real-time database synchronization.",
        features: [
          "Interactive room availability matrix and reservation booking workflow.",
          "Centralized guest profile directory with stay history and billing status.",
          "Supabase authentication and row-level security for administrative routes.",
          "Responsive Tailwind CSS dashboard tailored for desktop and tablet reception desks."
        ],
        architecture:
          "Client-side React application powered by Supabase PostgreSQL, Auth, and real-time subscriptions, deployed on Vercel."
      }
    },
    {
      id: "hospital-hms",
      featured: false,
      category: "Desktop / Enterprise",
      title: "Hospital Management System",
      summary:
        "Structured healthcare management software for patient records, appointment scheduling, and hospital staff administration.",
      image: "assets/HMS.jpg",
      imageAlt: "Hospital Management System interface preview",
      stack: ["Java", "MySQL"],
      githubUrl: "https://github.com/wegen-jr/java-project.git",
      liveUrl: "",
      caseStudy: {
        overview:
          "An enterprise-oriented desktop management system engineered in Java to digitize core hospital administration, reducing record lookup latency and enforcing structured appointment workflows.",
        features: [
          "Structured patient registration, medical history, and visit record management.",
          "Doctor-patient appointment scheduling with conflict checks.",
          "Departmental staff directory and role-scoped administrative controls.",
          "Persistent JDBC connectivity to a relational MySQL backend."
        ],
        architecture:
          "Object-oriented Java desktop application following layered MVC separation with JDBC data access objects backed by MySQL."
      }
    }
  ],

  skills: [
    {
      category: "Frontend",
      index: "01",
      items: [
        { name: "React", icon: "atom" },
        { name: "JavaScript (ES6+)", icon: "code" },
        { name: "HTML5 & CSS3", icon: "layout" },
        { name: "Tailwind CSS", icon: "wind" }
      ]
    },
    {
      category: "Backend",
      index: "02",
      items: [
        { name: "Node.js", icon: "server" },
        { name: "Express", icon: "route" },
        { name: "Java", icon: "coffee" },
        { name: "Python", icon: "terminal" }
      ]
    },
    {
      category: "Databases",
      index: "03",
      items: [
        { name: "MySQL", icon: "database" },
        { name: "PostgreSQL", icon: "layers" },
        { name: "MongoDB", icon: "box" },
        { name: "Supabase", icon: "zap" }
      ]
    },
    {
      category: "Tools & Environment",
      index: "04",
      items: [
        { name: "Git & GitHub", icon: "git" },
        { name: "Linux", icon: "terminal" },
        { name: "VS Code", icon: "code" },
        { name: "REST APIs / Postman", icon: "send" }
      ]
    }
  ]
};
