/**
 * Centralized projects configuration.
 *
 * How to manage projects:
 * - Add a new object to `projects` to automatically render a new card and detail page.
 * - `githubUrl` and `liveDemoUrl`: When left as "", their corresponding buttons are hidden.
 * - `status`: Supports "Completed", "In Development", or "Concept".
 * - `featured`: Set to true to highlight the project as Featured.
 * - `categories`: Used by the filter bar ("All", "Python", "Django", "AI / ML", "IoT", "Web Development").
 */

export const projectFilterCategories = [
  "All",
  "Python",
  "Django",
  "AI / ML",
  "IoT",
  "Web Development",
];

export const projects = [
  {
    id: 1,
    slug: "smart-energy",
    title: "Lightweight TinyML-Based Smart Energy Management System",
    category: "IoT",
    categories: ["IoT", "Python", "AI / ML", "Web Development"],
    categoryTags: ["IoT", "Python", "AI", "TinyML"],
    description:
      "An intelligent energy management system designed to monitor electricity consumption, predict future energy usage, detect abnormal energy patterns, and support efficient appliance management.",
    technologies: [
      "Python",
      "Flask",
      "ESP32",
      "PZEM-004T",
      "TinyML",
      "TensorFlow Lite Micro",
      "SQLite / MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    features: [
      "Real-time voltage monitoring",
      "Current and power monitoring",
      "Energy consumption tracking",
      "Energy prediction",
      "Anomaly detection",
      "Electricity cost estimation",
      "Energy-saving recommendations",
      "Appliance status monitoring",
      "Web dashboard with historical records",
    ],
    image: "/projects/smart-energy.svg",
    screenshots: ["/projects/smart-energy.svg"],
    githubUrl: "",
    liveDemoUrl: "",
    detailsUrl: "/projects/smart-energy",
    status: "In Development",
    statusNote: "Final-year main project",
    featured: true,
    architecture: {
      overview:
        "A two-tier edge-to-web architecture where electrical parameters captured by the PZEM-004T sensor module are processed on an ESP32 microcontroller running TensorFlow Lite Micro and transmitted via HTTP/JSON to a Python Flask backend backed by SQLite/MySQL.",
      hardwareComponents: [
        "ESP32 Microcontroller (Wi-Fi + Edge Inference host)",
        "PZEM-004T AC Power & Energy Monitoring Module",
        "UART serial interface between sensor module and ESP32",
        "Connected household appliance load circuit",
      ],
      softwareTechnologies: [
        "Python & Flask REST API for telemetry ingestion and dashboard serving",
        "TinyML / TensorFlow Lite Micro for lightweight prediction and anomaly checks",
        "SQLite / MySQL for time-series consumption and appliance history",
        "HTML, CSS, and JavaScript web dashboard for live monitoring and alerts",
      ],
      workingMethodology: [
        "PZEM-004T measures live line voltage, current, active power, and cumulative energy and streams frames over UART to the ESP32.",
        "ESP32 packages sensor readings as JSON payloads and transmits them over Wi-Fi/HTTP to the Flask server.",
        "TinyML inference and analytics evaluate usage trends to forecast near-term consumption, detect abnormal spikes, and estimate electricity cost.",
        "Processed telemetry, anomaly alerts, appliance status, and energy-saving recommendations are persisted in SQLite/MySQL and visualized on the web dashboard.",
      ],
    },
  },
  {
    id: 2,
    slug: "online-pharmacy-ocr",
    title: "Online Pharmacy with OCR-Powered Medicine Scanner",
    category: "Django",
    categories: ["Python", "Django", "AI / ML", "Web Development"],
    categoryTags: ["Python", "Django", "OCR", "Web Development"],
    description:
      "A web-based online pharmacy application that integrates OCR technology to extract medicine information from uploaded images and provides medicine searching and shopping functionality.",
    technologies: [
      "Python",
      "Django",
      "SQLite",
      "Tesseract OCR",
      "Pytesseract",
      "PIL",
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS",
    ],
    features: [
      "User authentication",
      "Medicine search",
      "OCR-based medicine scanning",
      "Shopping cart",
      "Database integration",
      "Responsive user interface",
    ],
    image: "/projects/online-pharmacy-ocr.svg",
    screenshots: ["/projects/online-pharmacy-ocr.svg"],
    githubUrl: "",
    liveDemoUrl: "",
    detailsUrl: "/projects/online-pharmacy-ocr",
    status: "Completed",
    statusNote: "",
    featured: true,
    architecture: {
      overview:
        "A Django web application combining image preprocessing (PIL) and Tesseract OCR (via Pytesseract) with an SQLite medicine catalog and authenticated shopping workflow.",
      hardwareComponents: [],
      softwareTechnologies: [
        "Python & Django for routing, authentication, and server-side processing",
        "PIL (Pillow) & Tesseract OCR / Pytesseract for text extraction from uploaded medicine images",
        "SQLite for user accounts, medicine inventory, and cart persistence",
        "HTML, CSS, JavaScript, and Tailwind CSS for a responsive storefront UI",
      ],
      workingMethodology: [
        "Users register or sign in and either search medicines directly or upload a photo of a medicine strip/prescription.",
        "Uploaded images are preprocessed using PIL and passed through Tesseract OCR via Pytesseract to extract medicine text.",
        "Extracted keywords are matched against the SQLite catalog to display matching medicines.",
        "Users add matched medicines to their shopping cart and manage items seamlessly through the responsive web interface.",
      ],
    },
  },
  {
    id: 3,
    slug: "ecommerce-web-application",
    title: "E-Commerce Web Application",
    category: "Web Development",
    categories: ["Python", "Django", "Web Development"],
    categoryTags: ["Python", "Web Development", "Full Stack"],
    description:
      "A modern e-commerce application designed to provide a convenient online shopping experience with product browsing, searching, and shopping cart functionality.",
    technologies: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
    features: [
      "Product listing",
      "Product details",
      "Product search",
      "User authentication",
      "Shopping cart",
      "Order management",
    ],
    image: "/projects/ecommerce-app.svg",
    screenshots: ["/projects/ecommerce-app.svg"],
    githubUrl: "",
    liveDemoUrl: "",
    detailsUrl: "/projects/ecommerce-web-application",
    status: "Completed",
    statusNote: "",
    featured: false,
    architecture: {
      overview:
        "A full-stack Django and SQLite e-commerce web application supporting catalog browsing, search, session-backed cart state, user authentication, and order management.",
      hardwareComponents: [],
      softwareTechnologies: [
        "Python & Django for application logic, sessions, and route handlers",
        "SQLite for relational storage of products, users, carts, and orders",
        "HTML, CSS, and JavaScript for interactive storefront pages",
      ],
      workingMethodology: [
        "Visitors browse the product catalog, inspect dedicated product detail views, and filter products via search.",
        "Authenticated users add items to a persistent shopping cart and review quantities prior to checkout.",
        "Confirmed orders are recorded in SQLite and surfaced through the order management flow.",
      ],
    },
  },
];

