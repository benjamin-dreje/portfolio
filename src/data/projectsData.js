const projectsData = [
  {
    slug: "crm-system",
    name: "Full-Stack CRM System",
    subtitle: "MERN Stack & Next.js",
    category: "Fullstack",
    description:
      "Developed a full-stack CRM platform designed to centralize customer management, sales tracking, and employee performance monitoring.",
    problem:
      "Managing customers and sales through spreadsheets and disconnected tools makes it difficult to track performance, monitor productivity, and maintain organized customer records.",
    solution:
      "Built a centralized CRM system that helps businesses manage customers, track sales activities, monitor employee performance, and gain insights through an analytics dashboard.",
    technologies: [
      "Next.js (App Router)",
      "React",
      "JavaScript",
      "TanStack Query",
      "Chart.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "RESTful APIs",
      "JWT",
      "bcrypt",
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Render",
      "Next.js Proxy",
    ],
    features: [
      "Dashboard & Analytics: Sales performance, total sales, customer activity, and business metrics.",
      "Customer Management: Full CRUD operations for customer records and profiles.",
      "Sales Tracking: Monitor sales, deal statuses, transaction amounts, notes, and activity history.",
      "Employee Management: Create, manage, and delete employee accounts, track individual sales performance, average sales, and last sale date.",
      "RBAC: Role-based permissions for Admins, Managers, and Employees.",
      "Authentication: JWT authentication, HTTP-only cookies, and protected routes.",
    ],
    learned:
      "Gained practical experience in full-stack development, REST API design, database modeling, authentication, authorization, server-state management, and frontend-backend communication using a proxy architecture.",
    liveUrl: "https://benjamin-system.vercel.app/",
  },
  {
    slug: "ecommerce-store",
    name: "Full-Stack E-Commerce Perfume Store",
    subtitle: "MERN Stack & Next.js",
    category: "Fullstack",
    description:
      "Developed a full-stack e-commerce platform for an online perfume store, providing customers with a seamless shopping experience, product browsing, and order management.",
    problem:
      "Online stores need an organized platform that allows customers to explore products, manage shopping carts, and place orders through a simple and intuitive shopping experience.",
    solution:
      "Built a full-stack e-commerce application featuring product categories, detailed product pages, shopping cart management, and a guest-based order system without requiring user registration.",
    technologies: [
      "Next.js (App Router)",
      "React",
      "JavaScript",
      "Context API",
      "HTML",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "RESTful APIs",
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Render",
      "Configured API URL paths",
    ],
    features: [
      "Product Catalog: Browse perfumes and explore product information.",
      "Product Categories: Organize perfumes into categories for easier navigation.",
      "Product Details: Dedicated product pages with different size options.",
      "Shopping Cart: Add, remove, and manage products in the cart.",
      "Persistent Cart: Maintain cart data across sessions using localStorage.",
      "Guest User Management: Generate a unique Guest ID to identify customers without requiring account registration.",
      "Order Management: Associate customer orders with their unique Guest ID.",
      "State Management: React Context API for centralized cart state management.",
    ],
    learned:
      "Gained hands-on experience building a full-stack e-commerce application, managing global state with Context API, implementing persistent client-side storage, designing RESTful APIs, handling guest-based order management, database modeling, and deploying frontend and backend services.",
    liveUrl: "https://perfume-nine-chi.vercel.app/",
  },
];

export default projectsData;
