import mongoose, {
  Schema,
  models,
  model,
} from "mongoose";

const WebsiteSchema = new Schema(
  {
    companyName: {
      type: String,
      default: "PrimeFinish Services",
    },

    companyTagline: {
      type: String,
      default:
        "Professional Cleaning Services",
    },

    logo: {
      type: String,
      default: "",
    },

    favicon: {
      type: String,
      default: "",
    },

    hero: {
      badge: {
        type: String,
        default: "Premium Cleaning Services",
      },

      title: {
        type: String,
        default:
          "Professional Cleaning For Modern Spaces",
      },

      description: {
        type: String,
        default:
          "PrimeFinish Services delivers premium residential, commercial and specialist cleaning solutions with meticulous attention to detail, reliability and care.",
      },

      image: {
        type: String,
        default: "",
      },

      primaryButtonText: {
        type: String,
        default: "Request A Quote",
      },

      primaryButtonLink: {
        type: String,
        default: "#booking",
      },

      secondaryButtonText: {
        type: String,
        default: "Our Services",
      },

      secondaryButtonLink: {
        type: String,
        default: "#services",
      },

      projectsCompleted: {
        type: Number,
        default: 100,
      },

      clientSatisfaction: {
        type: String,
        default: "98%",
      },

      floatingTitle: {
        type: String,
        default:
          "Excellence In Every Detail",
      },

      floatingDescription: {
        type: String,
        default:
          "Delivering spotless environments for homes, offices and commercial facilities.",
      },
    },

    about: {
      image: {
        type: String,
        default: "",
      },

      title: {
        type: String,
        default:
          "About PrimeFinish Services",
      },

      heading: {
        type: String,
        default:
          "Delivering Exceptional Cleaning Solutions With Professional Excellence",
      },

      paragraphOne: {
        type: String,
        default:
          "PrimeFinish Services was founded with a commitment to providing premium cleaning solutions that combine professionalism, reliability and attention to detail.",
      },

      paragraphTwo: {
        type: String,
        default:
          "Through innovation, trained personnel, eco-friendly cleaning practices and a customer-first approach, we continue to set new standards in the cleaning industry.",
      },

      mission: {
        type: String,
        default:
          "To provide reliable and high-quality cleaning services that create healthier, cleaner and more productive spaces.",
      },

      vision: {
        type: String,
        default:
          "To become the most trusted cleaning solutions company known for excellence, innovation and customer satisfaction.",
      },

      values: {
        type: [String],
        default: [
          "Integrity",
          "Excellence",
          "Reliability",
          "Innovation",
          "Professionalism",
          "Customer Care",
        ],
      },

      successfulProjects: {
        type: Number,
        default: 100,
      },
    },

    contact: {
      phone: {
        type: String,
        default: "",
      },

      email: {
        type: String,
        default: "",
      },

      whatsapp: {
        type: String,
        default: "",
      },

      address: {
        type: String,
        default: "",
      },
    },

    social: {
      facebook: {
        type: String,
        default: "",
      },

      instagram: {
        type: String,
        default: "",
      },

      linkedin: {
        type: String,
        default: "",
      },

      twitter: {
        type: String,
        default: "",
      },

      tiktok: {
        type: String,
        default: "",
      },
    },

    footer: {
      description: {
        type: String,
        default:
          "PrimeFinish Services provides premium residential, commercial and specialist cleaning services.",
      },

      copyright: {
        type: String,
        default:
          "© PrimeFinish Services. All Rights Reserved.",
      },

      openingHours: {
        type: String,
        default:
          "Mon - Sat : 8:00 AM - 6:00 PM",
      },
    },

    seo: {
      metaTitle: {
        type: String,
        default:
          "PrimeFinish Services",
      },

      metaDescription: {
        type: String,
        default:
          "Professional residential and commercial cleaning services.",
      },

      keywords: {
        type: String,
        default:
          "cleaning, office cleaning, residential cleaning, commercial cleaning",
      },

      ogImage: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  }
);

export default models.Website ||
  model("Website", WebsiteSchema);