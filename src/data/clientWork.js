// Client work is shown anonymously by default (no client names, no live links).
// If a client gives written permission, set SHOW_CLIENT_NAMES to true and the
// real name + live link will be used for the featured items below.
export const SHOW_CLIENT_NAMES = false;

// Featured work (has screenshots in /public/projects)
const featured = [
  {
    id: 1,
    publicTitle: "Custom Furniture E-commerce Website",
    clientName: "WOODWILL",
    image: "/projects/woodwill.jpg",
    category: "Client work · E-commerce",
    status: "Production",
    description:
      "Production website for a premium home, furniture and interiors brand: product catalogue with search and category filters, portfolio showcase, custom-quote and space-planning request flows, cart, checkout and payment-gateway integration, with a premium animated, mobile-first interface.",
    tech: ["React", "Django", "DRF", "PostgreSQL", "Razorpay", "Railway"],
    live: "https://www.woodwillhomes.com/",
  },
  {
    id: 2,
    publicTitle: "Clinic & Therapy Centre Management Platform",
    clientName: "Happy Hearts",
    image: "/projects/happyhearts.png",
    category: "Client work · Full stack",
    status: "Production",
    description:
      "Production management platform for a child-care and therapy centre, with role-based workflows for administrators, receptionists, therapists, families and children: locations, clinical services, therapist availability and scheduling.",
    tech: ["React", "Django", "Django REST Framework", "PostgreSQL", "JWT"],
    live: "https://www.happyheartsclinic.com/",
  },
];

export const featuredWork = featured.map((item) => ({
  id: item.id,
  title: SHOW_CLIENT_NAMES ? item.clientName : item.publicTitle,
  image: item.image,
  category: item.category,
  status: item.status,
  description: item.description,
  tech: item.tech,
  live: SHOW_CLIENT_NAMES ? item.live : "",
}));

// More delivered work (no screenshots needed)
export const moreWork = [
  {
    id: 3,
    title: "Client & Admin Operations Portal",
    category: "Internal product · Full stack",
    description:
      "Portal where admins manage clients, projects, milestones, sprints, tasks, payment plans and deliverables, and clients track live progress. Includes quote editing with client notifications, auto-generated invoice PDFs, in-app messaging, a service-support module (raise, assign, update and close issues) and an installable mobile layout.",
    tech: ["Django", "DRF", "React", "PostgreSQL", "JWT"],
  },
  {
    id: 4,
    title: "Special-Education Centre Website & Role-Based Portal",
    category: "Client work · Website + portal",
    description:
      "Multi-page website with a custom brand system and scroll-driven motion, plus a four-role portal prototype (admin, coordinator, therapist, parent). Deployed from GitHub to Cloudflare Pages with a custom domain, cookie consent and privacy policy.",
    tech: ["React", "Vite", "Framer Motion", "Lenis", "Cloudflare Pages"],
  },
  {
    id: 5,
    title: "Creative Studio Portfolio Website",
    category: "Client work · Website",
    description:
      "Showcase site with a masonry work gallery and lightbox, a camera-autofocus style loader and a particle text animation on headings.",
    tech: ["React", "Vite", "GSAP", "ScrollTrigger", "Lenis"],
  },
  {
    id: 6,
    title: "Healthcare App Frontend Redesign",
    category: "Client work · Frontend",
    description:
      "Full redesign of a healthcare app's frontend into a premium, animated interface built on a shared motion system.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
  },
];

export const services = [
  "Business websites",
  "Client & admin portals",
  "E-commerce with payments",
  "REST APIs & backends",
  "Redesigns & performance",
];

export default featuredWork;
