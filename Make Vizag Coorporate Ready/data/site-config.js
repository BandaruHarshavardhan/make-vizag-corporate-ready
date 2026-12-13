/**
 * ============================================================================
 * MVCR SITE CONFIGURATION
 * Contains only verified/user-provided copy and empty placeholders for
 * unverified links, metrics, mission/vision, and contact details.
 * ============================================================================
 */
window.MVCR_DATA = window.MVCR_DATA || {};

window.MVCR_DATA.siteConfig = {
  brand: {
    shortName: "MVCR",
    fullName: "Make Vizag Corporate Ready",
    location: "Visakhapatnam",
    email: "", // Add verified contact email when available
    copyright: "© 2026 Make Vizag Corporate Ready (MVCR)."
  },

  links: {
    joinFormUrl: "https://chat.whatsapp.com/F5LqQkEn9Fj0hYYUu9mDSI", // Verified Make Vizag Corporate Ready WhatsApp Group
    instagram: "",   // Add verified Instagram URL when available
    linkedin: ""     // Add verified LinkedIn URL when available
  },

  hero: {
    eyebrow: "Visakhapatnam Student Community",
    heading: "Your Potential. Your Skills. Your Future.",
    supportingText:
      "Empowering Vizag's students to develop the skills, confidence and professional mindset needed to thrive in the corporate world.",
    primaryCta: { label: "Explore MVCR", href: "#about" },
    secondaryCta: { label: "Join Our Community", href: "join.html" },
    image: "assets/images/hero-collab.jpg",
    imageAlt: "Decorative illustration of students collaborating in a modern workspace",
    floatingCard: {
      title: "Campus to Corporate",
      subtitle: "Preparing students for professional careers"
    },
    pillars: [
      "Corporate Readiness",
      "Leadership & Teamwork",
      "Skill Development"
    ]
  },

  aboutPreview: {
    eyebrow: "About MVCR",
    heading: "Bridging the Gap Between Campus and Corporate.",
    description:
      "Make Vizag Corporate Ready is a community focused on empowering students with practical skills, professional confidence and industry awareness to help them prepare for the transition from campus to corporate careers.",
    image: "assets/images/about-bridge.jpg",
    imageAlt: "Decorative illustration representing career guidance and readiness",
    badge: "Make Vizag Corporate Ready",
    highlights: [],
    ctaLabel: "About MVCR",
    ctaHref: "about.html"
  },

  focusAreas: {
    eyebrow: "Our Focus Areas",
    heading: "Our Focus Areas",
    subtitle:
      "Core areas guiding Make Vizag Corporate Ready's student-focused approach.",
    items: [
      {
        id: "corporate-readiness",
        title: "Corporate Readiness",
        description:
          "Preparing students for workplace expectations, professional culture and career opportunities.",
        icon: "briefcase"
      },
      {
        id: "leadership-teamwork",
        title: "Leadership & Teamwork",
        description:
          "Developing leadership, collaboration and communication skills.",
        icon: "users"
      },
      {
        id: "skill-development",
        title: "Skill Development",
        description:
          "Encouraging practical learning, problem-solving and continuous development.",
        icon: "sparkles"
      },
      {
        id: "networking-community",
        title: "Networking & Community",
        description:
          "Connecting students with peers, professionals and opportunities to grow.",
        icon: "compass"
      }
    ]
  },

  /**
   * Hidden until verified community statistics are provided.
   * Set `enabled: true` and populate `metrics` when verified figures exist.
   */
  impact: {
    enabled: false,
    eyebrow: "Community Impact",
    heading: "Community Impact",
    subtitle: "",
    metrics: []
  },

  joinCta: {
    heading: "Your Career Journey Starts Here.",
    supportingText:
      "Be part of a community that helps you grow, learn and prepare for the professional world.",
    buttonLabel: "Join MVCR",
    unavailableLabel: "Applications Coming Soon",
    secondaryLabel: "Join Details",
    secondaryHref: "join.html"
  },

  aboutPage: {
    eyebrow: "About Us",
    title: "Bridging the Gap Between Campus and Corporate.",
    subtitle:
      "Make Vizag Corporate Ready is a community focused on empowering students with practical skills, professional confidence and industry awareness to help them prepare for the transition from campus to corporate careers.",
    cards: [
      {
        title: "Our Mission",
        tinted: true,
        content:
          "To make Vizag corporate ready — a movement to drive Vizag towards a strong corporate culture, helping students shape their future by knowing their skill gaps and filling them."
      }
    ],
    approach: {
      heading: "",
      subtitle: "",
      steps: []
    }
  },

  joinPage: {
    eyebrow: "Join Our Community",
    title: "Your Career Journey Starts Here.",
    subtitle:
      "Be part of a community that helps you grow, learn and prepare for the professional world.",
    /**
     * Add confirmed membership benefits here once finalized.
     */
    benefits: []
  }
};
