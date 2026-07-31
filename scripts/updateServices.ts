import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "../models/Service";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

async function runMigration() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("✅ Connected to MongoDB");

    const updates = [

  // ==========================================
  // RESIDENTIAL CLEANING
  // ==========================================

  {
    slug: "residential-cleaning",

    benefits: [
      "Creates a healthier living environment",
      "Removes dust, allergens and bacteria",
      "Saves valuable time",
      "Professionally trained cleaners",
      "Eco-friendly cleaning products",
      "Consistent high-quality cleaning",
    ],

    includes: [
      "Bedrooms",
      "Living rooms",
      "Bathrooms",
      "Kitchen cleaning",
      "Floor vacuuming and mopping",
      "Window sills",
      "Dusting furniture",
      "Trash removal",
    ],

    process: [
      "Book Service",
      "Schedule Appointment",
      "Professional Cleaning",
      "Quality Inspection",
      "Enjoy Your Space",
    ],

    faqs: [
      {
        question: "Do I need to provide cleaning supplies?",
        answer:
          "No. Our team arrives fully equipped with professional cleaning products and equipment.",
      },
      {
        question: "Can I schedule recurring cleaning?",
        answer:
          "Yes. We offer weekly, bi-weekly and monthly cleaning plans.",
      },
      {
        question: "Are your cleaning products safe for children and pets?",
        answer:
          "Absolutely. We use safe, eco-friendly cleaning products whenever possible.",
      },
      {
        question: "How long does residential cleaning take?",
        answer:
          "Most homes are completed within a few hours depending on the property size and condition.",
      },
    ],
  },



  // ==========================================
  // COMMERCIAL CLEANING
  // ==========================================

  {
    slug: "commercial-cleaning",

    benefits: [
      "Creates a professional business image",
      "Improves workplace hygiene",
      "Reduces employee illness",
      "Flexible cleaning schedules",
      "Experienced commercial cleaners",
      "Reliable service delivery",
    ],

    includes: [
      "Reception areas",
      "Office spaces",
      "Conference rooms",
      "Restrooms",
      "Common areas",
      "Floor cleaning",
      "Glass cleaning",
      "Waste disposal",
    ],

    process: [
      "Site Inspection",
      "Cleaning Plan",
      "Professional Cleaning",
      "Quality Inspection",
      "Ongoing Maintenance",
    ],

    faqs: [
      {
        question: "Can cleaning be done after business hours?",
        answer:
          "Yes. We provide evening, overnight and weekend cleaning services.",
      },
      {
        question: "Do you provide contract cleaning?",
        answer:
          "Yes. We offer daily, weekly and customized commercial cleaning contracts.",
      },
      {
        question: "Can you clean large office buildings?",
        answer:
          "Absolutely. We handle commercial facilities of all sizes.",
      },
      {
        question: "Do you supply cleaning equipment?",
        answer:
          "Yes. All equipment and supplies are provided by our team.",
      },
    ],
  },



  // ==========================================
  // OFFICE CLEANING
  // ==========================================

  {
    slug: "office-cleaning",

    benefits: [
      "Creates a healthier work environment",
      "Improves employee productivity",
      "Maintains professional appearance",
      "Flexible cleaning schedule",
      "Reduces germs and bacteria",
      "Experienced office cleaning specialists",
    ],

    includes: [
      "Office desks",
      "Reception areas",
      "Meeting rooms",
      "Washrooms",
      "Kitchenettes",
      "Floor vacuuming",
      "Dusting workstations",
      "Trash collection",
    ],

    process: [
      "Consultation",
      "Schedule Visit",
      "Detailed Cleaning",
      "Final Inspection",
      "Customer Approval",
    ],

    faqs: [
      {
        question: "Can you clean before office hours?",
        answer:
          "Yes. We work around your business schedule to avoid interruptions.",
      },
      {
        question: "Do you clean office electronics?",
        answer:
          "Yes. We carefully clean desks, monitors and office equipment using appropriate cleaning methods.",
      },
      {
        question: "Can the cleaning plan be customized?",
        answer:
          "Absolutely. Every office receives a cleaning schedule tailored to its needs.",
      },
      {
        question: "Do you offer long-term office contracts?",
        answer:
          "Yes. Many of our clients use weekly, monthly and annual cleaning contracts.",
      },
    ],
  },

    // ==========================================
  // POST CONSTRUCTION CLEANING
  // ==========================================

  {
    slug: "post-construction-cleaning",

    benefits: [
      "Removes stubborn construction dust",
      "Makes new buildings move-in ready",
      "Protects newly installed finishes",
      "Improves indoor air quality",
      "Professional equipment for deep cleaning",
      "Fast project turnaround",
    ],

    includes: [
      "Construction dust removal",
      "Wall cleaning",
      "Window cleaning",
      "Floor scrubbing",
      "Paint stain removal",
      "Cabinet cleaning",
      "Light fixture cleaning",
      "Final detailing",
    ],

    process: [
      "Site Assessment",
      "Dust Removal",
      "Deep Cleaning",
      "Quality Inspection",
      "Project Handover",
    ],

    faqs: [
      {
        question: "Do you remove construction debris?",
        answer:
          "Yes. We remove light construction debris and thoroughly clean all accessible areas.",
      },
      {
        question: "Can you clean newly completed buildings?",
        answer:
          "Absolutely. We prepare newly completed residential and commercial properties for occupation.",
      },
      {
        question: "Do you remove paint splashes?",
        answer:
          "Yes. We carefully remove paint residue, stickers and construction dust without damaging finished surfaces.",
      },
      {
        question: "Do I need this service before moving in?",
        answer:
          "Yes. Post-construction cleaning ensures the property is clean, safe and ready for immediate use.",
      },
    ],
  },



  // ==========================================
  // MOVE-IN-CLEANING
  // ==========================================

  {
  slug: "move-in-cleaning",

  benefits: [
    "Fresh start for your new home",
    "Complete property sanitization",
    "Removes dust and allergens",
    "Reduces moving stress",
    "Ready for immediate occupancy",
    "Professional deep cleaning",
  ],

  includes: [
    "Kitchen cleaning",
    "Bathroom sanitization",
    "Bedroom cleaning",
    "Cabinet cleaning",
    "Window cleaning",
    "Floor cleaning",
    "Dusting",
    "Waste removal",
  ],

  process: [
    "Book Service",
    "Property Assessment",
    "Deep Cleaning",
    "Final Inspection",
    "Move In",
  ],

  faqs: [
    {
      question: "Should I book before moving my furniture?",
      answer:
        "Yes. Cleaning before moving in allows us to reach every part of the property.",
    },
    {
      question: "Do you disinfect the property?",
      answer:
        "Yes. We sanitize kitchens, bathrooms and all high-touch surfaces.",
    },
    {
      question: "Can you clean newly renovated homes?",
      answer:
        "Absolutely. We prepare homes for comfortable occupancy.",
    },
    {
      question: "Do I need to be present?",
      answer:
        "No. As long as access is arranged, we can complete the cleaning.",
    },
  ],
},

{
  slug: "move-out-cleaning",

  benefits: [
    "Leaves the property spotless",
    "Helps recover tenancy deposits",
    "Ideal for landlords and tenants",
    "Removes built-up dirt",
    "Professional final cleaning",
    "Ready for new occupants",
  ],

  includes: [
    "Kitchen deep cleaning",
    "Bathroom sanitization",
    "Bedroom cleaning",
    "Living room cleaning",
    "Window cleaning",
    "Floor cleaning",
    "Cabinet cleaning",
    "Waste removal",
  ],

  process: [
    "Book Service",
    "Property Inspection",
    "Deep Cleaning",
    "Final Inspection",
    "Property Ready",
  ],

  faqs: [
    {
      question: "Can you clean an empty apartment?",
      answer:
        "Yes. Empty properties receive a complete top-to-bottom cleaning.",
    },
    {
      question: "Is this suitable for landlords?",
      answer:
        "Yes. We work with landlords, tenants and estate managers.",
    },
    {
      question: "Do you remove stains?",
      answer:
        "Yes. We remove as many stains as possible using professional techniques.",
    },
    {
      question: "Can I book an urgent service?",
      answer:
        "Yes. Subject to availability, urgent bookings are accepted.",
    },
  ],
},


  // ==========================================
  // INDUSTRIAL CLEANING
  // ==========================================

  {
    slug: "industrial-cleaning",

    benefits: [
      "Improves workplace safety",
      "Maintains industrial hygiene",
      "Reduces equipment downtime",
      "Supports compliance standards",
      "Professional industrial cleaners",
      "Large-scale cleaning capability",
    ],

    includes: [
      "Factory floor cleaning",
      "Warehouse cleaning",
      "Machine area cleaning",
      "High dust removal",
      "Waste collection",
      "Industrial surface cleaning",
      "Walkway cleaning",
      "General facility cleaning",
    ],

    process: [
      "Site Inspection",
      "Risk Assessment",
      "Industrial Cleaning",
      "Safety Inspection",
      "Completion Report",
    ],

    faqs: [
      {
        question: "Do you clean active factories?",
        answer:
          "Yes. We work around production schedules to minimise disruption.",
      },
      {
        question: "Are your staff safety trained?",
        answer:
          "Yes. Every member follows strict industrial safety procedures.",
      },
      {
        question: "Can you clean warehouses?",
        answer:
          "Absolutely. We clean warehouses, production facilities and industrial plants.",
      },
      {
        question: "Do you use industrial-grade equipment?",
        answer:
          "Yes. We use professional equipment designed for heavy-duty cleaning.",
      },
    ],
  },

    // ==========================================
  // UPHOLSTERY CLEANING
  // ==========================================

  {
    slug: "upholstery-cleaning",

    benefits: [
      "Extends furniture lifespan",
      "Removes deep stains and dirt",
      "Eliminates unpleasant odours",
      "Improves indoor air quality",
      "Safe for delicate fabrics",
      "Restores furniture appearance",
    ],

    includes: [
      "Sofa cleaning",
      "Chair cleaning",
      "Mattress cleaning",
      "Fabric protection treatment",
      "Stain removal",
      "Odour removal",
      "Vacuum extraction",
      "Fabric sanitization",
    ],

    process: [
      "Inspection",
      "Fabric Assessment",
      "Deep Cleaning",
      "Drying Process",
      "Final Inspection",
    ],

    faqs: [
      {
        question: "Can all fabric types be cleaned?",
        answer:
          "Yes. We first inspect every fabric before selecting the safest cleaning method.",
      },
      {
        question: "Will stains be completely removed?",
        answer:
          "Most stains can be removed or significantly reduced depending on their age and type.",
      },
      {
        question: "How long does drying take?",
        answer:
          "Most furniture dries within a few hours after professional cleaning.",
      },
      {
        question: "Is the cleaning safe for children and pets?",
        answer:
          "Yes. We use safe, eco-friendly upholstery cleaning solutions.",
      },
    ],
  },



  // ==========================================
  // JANITORIAL SERVICES
  // ==========================================

  {
    slug: "janitorial-services",

    benefits: [
      "Consistent daily cleanliness",
      "Professional maintenance",
      "Healthier work environment",
      "Flexible cleaning schedules",
      "Reliable cleaning personnel",
      "Improves workplace image",
    ],

    includes: [
      "Daily office cleaning",
      "Restroom maintenance",
      "Floor care",
      "Waste disposal",
      "Surface sanitization",
      "Kitchen cleaning",
      "Glass cleaning",
      "Supply replenishment",
    ],

    process: [
      "Needs Assessment",
      "Cleaning Schedule",
      "Routine Cleaning",
      "Quality Monitoring",
      "Continuous Support",
    ],

    faqs: [
      {
        question: "Do you provide daily janitorial services?",
        answer:
          "Yes. Daily, weekly and custom schedules are available.",
      },
      {
        question: "Can you assign permanent cleaning staff?",
        answer:
          "Yes. Dedicated personnel can be assigned to your facility.",
      },
      {
        question: "Do you supply consumables?",
        answer:
          "Yes. We can supply toiletries and cleaning consumables upon request.",
      },
      {
        question: "Can services be provided outside business hours?",
        answer:
          "Absolutely. We operate according to your preferred schedule.",
      },
    ],
  },



  // ==========================================
  // FUMIGATION SERVICES
  // ==========================================

  {
    slug: "fumigation",

    benefits: [
      "Eliminates harmful pests",
      "Protects homes and businesses",
      "Safe treatment methods",
      "Long-lasting pest control",
      "Reduces health risks",
      "Professional application",
    ],

    includes: [
      "Cockroach treatment",
      "Mosquito control",
      "Rodent treatment",
      "Termite treatment",
      "Bed bug treatment",
      "Ant control",
      "Preventive spraying",
      "Property inspection",
    ],

    process: [
      "Inspection",
      "Pest Identification",
      "Treatment Application",
      "Safety Inspection",
      "Follow-up Visit",
    ],

    faqs: [
      {
        question: "Is fumigation safe for children and pets?",
        answer:
          "Yes. We provide safety instructions and use approved treatment products.",
      },
      {
        question: "How long should we stay away after treatment?",
        answer:
          "This depends on the treatment used, but we provide clear guidance before every service.",
      },
      {
        question: "Do you offer preventive pest control?",
        answer:
          "Yes. Preventive fumigation plans are available for homes and businesses.",
      },
      {
        question: "How often should fumigation be done?",
        answer:
          "Most properties benefit from fumigation every three to six months.",
      },
    ],
  },

    // ==========================================
  // LAUNDRY SERVICES
  // ==========================================

  {
    slug: "laundry-services",

    benefits: [
      "Professionally cleaned garments",
      "Fresh smell and hygienic finish",
      "Saves valuable time",
      "Expert stain removal",
      "Care for delicate fabrics",
      "Convenient pickup and delivery options",
    ],

    includes: [
      "Washing",
      "Drying",
      "Ironing",
      "Folding",
      "Stain treatment",
      "Bed linen cleaning",
      "Curtain cleaning",
      "Garment care",
    ],

    process: [
      "Pickup / Drop-off",
      "Sorting & Inspection",
      "Professional Washing",
      "Ironing & Folding",
      "Delivery",
    ],

    faqs: [
      {
        question: "Do you wash delicate fabrics?",
        answer:
          "Yes. We carefully separate garments and use the appropriate washing methods for delicate materials.",
      },
      {
        question: "Can you remove difficult stains?",
        answer:
          "Yes. We use professional stain-removal techniques to achieve the best possible results.",
      },
      {
        question: "Do you offer same-day laundry?",
        answer:
          "Depending on workload and location, same-day service may be available.",
      },
      {
        question: "Do you provide pickup and delivery?",
        answer:
          "Yes. Pickup and delivery services are available in selected locations.",
      },
    ],
  },



  // ==========================================
  // DEEP CLEANING
  // ==========================================

  {
    slug: "deep-cleaning",

    benefits: [
      "Removes hidden dirt and bacteria",
      "Restores freshness to your property",
      "Ideal before special events",
      "Healthier indoor environment",
      "Professional detailing",
      "Exceptional cleaning results",
    ],

    includes: [
      "Kitchen deep cleaning",
      "Bathroom descaling",
      "Wall spot cleaning",
      "Window cleaning",
      "Floor scrubbing",
      "Furniture dusting",
      "Behind-appliance cleaning",
      "High-touch surface sanitization",
    ],

    process: [
      "Inspection",
      "Deep Cleaning Plan",
      "Complete Deep Cleaning",
      "Quality Inspection",
      "Customer Walkthrough",
    ],

    faqs: [
      {
        question: "How is deep cleaning different from regular cleaning?",
        answer:
          "Deep cleaning targets hidden dirt, stubborn stains and areas that are not cleaned during routine maintenance.",
      },
      {
        question: "How often should deep cleaning be done?",
        answer:
          "Most homes and businesses benefit from a deep cleaning every three to six months.",
      },
      {
        question: "Do I need to be present?",
        answer:
          "Not necessarily. As long as we have access to the property, we can complete the service.",
      },
      {
        question: "Do you move furniture?",
        answer:
          "Where practical and safe, we move light furniture to clean underneath and behind it.",
      },
    ],
  },
];


    for (const item of updates) {
      await Service.updateOne(
        { slug: item.slug },
        {
          $set: {
            benefits: item.benefits,
            includes: item.includes,
            process: item.process,
            faqs: item.faqs,
          },
        }
      );

      console.log(`✅ Updated ${item.slug}`);
    }

    console.log("🎉 Migration completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

runMigration();