import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogueProducts } from "../../../data/catalogue";

const siteUrl = "https://rajlaxmibosch.com";

const categoryPages = [
  {
    slug: "washing-machines-bhubaneswar",
    category: "Washing machines",
    title: "Bosch Washing Machines in Bhubaneswar",
    intro: "Explore Bosch front-load washing machines at RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE in Bhubaneswar. Compare listed 8 kg, 9 kg and 10 kg Bosch washing machine models by capacity, Series, spin speed, wash functions and dimensions. Check Bosch-published MRP where verified, then enquire for Rajlaxmi's current washing machine price, stock and delivery in Bhubaneswar or Cuttack.",
    localCopy: "Searching for a Bosch washing machine in Bhubaneswar or Cuttack? Visit or contact RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a Bhubaneswar showroom. Share the capacity or model number to compare specifications and confirm the Bosch MRP, Rajlaxmi offer price, stock, delivery and showroom viewing availability."
  },
  {
    slug: "refrigerators-bhubaneswar",
    category: "Refrigerators",
    title: "Bosch Refrigerators in Bhubaneswar",
    intro: "Discover Bosch refrigerators and fridge-freezers available in the RAJLAXMI ENTERPRISES catalogue. Review model features, dimensions and verified Bosch MRP information before enquiring about current offers and availability.",
    localCopy: "Visit or contact RAJLAXMI ENTERPRISES in Bhubaneswar for guidance on choosing a Bosch refrigerator. The retailer serves customers in Bhubaneswar and Cuttack, Odisha; stock, delivery and current offer prices are confirmed on enquiry.",
  },
  {
    slug: "dishwashers-bhubaneswar",
    category: "Dishwashers",
    title: "Bosch Dishwashers in Bhubaneswar",
    intro: "Compare Bosch freestanding and built-in dishwashers listed by RAJLAXMI ENTERPRISES. Explore available model details, place settings and installation formats, and enquire for current pricing and availability in Bhubaneswar and Cuttack.",
    localCopy: "RAJLAXMI ENTERPRISES is a BOSCH BRAND STORE for BOSCH HOME appliances with a showroom in Bhubaneswar. Contact the team for dishwasher selection guidance, current offer prices, stock and delivery information across Bhubaneswar and Cuttack.",
  },
  {
    slug: "ovens-cooking-bhubaneswar",
    category: "Ovens & cooking",
    title: "Bosch Ovens & Cooking Appliances in Bhubaneswar",
    intro: "Explore Bosch ovens and cooking appliances in the RAJLAXMI ENTERPRISES catalogue. Review verified model information and Bosch-published MRPs where available, then enquire for current offers and local availability.",
    localCopy: "Customers in Bhubaneswar and Cuttack can contact RAJLAXMI ENTERPRISES for help exploring Bosch cooking appliances. The Bhubaneswar showroom offers an in-person point of contact; please enquire before visiting to confirm a model is available to view.",
  },
  {
    slug: "chimneys-bhubaneswar",
    category: "Chimneys",
    title: "Bosch Chimneys & Cooker Hoods in Bhubaneswar",
    intro: "Explore Bosch kitchen chimneys and cooker hoods at RAJLAXMI ENTERPRISES. Compare wall-mounted and island hood designs, available widths, finishes and model specifications, then enquire for the current offer price and availability in Bhubaneswar or Cuttack.",
    localCopy: "Looking for a Bosch kitchen chimney or cooker hood in Bhubaneswar or Cuttack? RAJLAXMI ENTERPRISES is a BOSCH BRAND STORE with a showroom in Bhubaneswar. Share your kitchen layout and preferred model with the team to confirm product suitability, current offer price, stock and delivery before visiting.",
  },
  {
    slug: "gas-hobs-bhubaneswar",
    category: "Gas hobs",
    title: "Bosch Gas Hobs & Stoves in Bhubaneswar",
    intro: "Compare Bosch built-in gas hobs at RAJLAXMI ENTERPRISES, including Series 4 and Series 6 models listed in 75 cm and 90 cm widths. Review the model dimensions and product details, then enquire for current pricing and availability in Bhubaneswar and Cuttack.",
    localCopy: "Searching for a Bosch gas stove, built-in gas hob or cooktop in Bhubaneswar or Cuttack? Contact RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a Bhubaneswar showroom. Confirm the exact model, countertop cut-out, gas connection compatibility, current offer price and availability with the team before purchase.",
  },
  {
    slug: "vacuum-cleaners-bhubaneswar",
    category: "Vacuum cleaners",
    title: "Bosch Vacuum Cleaners in Bhubaneswar",
    intro: "See Bosch vacuum cleaner models currently listed in the RAJLAXMI ENTERPRISES catalogue. Check model information and enquire directly for the latest offer price, stock status and delivery options.",
    localCopy: "RAJLAXMI ENTERPRISES serves Bosch Home appliance customers in Bhubaneswar and Cuttack from its Bhubaneswar showroom. Contact the retailer to confirm vacuum cleaner model availability and current pricing before placing an order.",
  },
] as const;

const categoryGuides: Record<string, { heading: string; intro: string; points: string[]; faqs: { question: string; answer: string }[] }> = {
  "Chimneys": {
    heading: "Choose a Bosch kitchen chimney for your kitchen layout",
    intro: "Start with the layout above your cooktop. Bosch cooker hoods in the current catalogue include wall-mounted and island designs, so the right format depends on where the hob sits and how the kitchen is planned. Compare the exact model dimensions and installation requirements before deciding.",
    points: [
      "Wall-mounted cooker hoods are intended for a cooking area positioned against a wall; check the DWK98IJ60I product details.",
      "Island cooker hoods are designed for a hob positioned on a kitchen island; the catalogue lists DIB098G50I at 90 cm and DIB128G50I at 120 cm.",
      "Measure the available width and ceiling or wall clearances, then compare them with the exact product dimensions and installation instructions.",
      "Confirm ducting or recirculation options, filter requirements, extraction performance and installation support from the official model documentation before purchase.",
      "Ask RAJLAXMI ENTERPRISES to confirm current price, stock and whether the model can be viewed at the Bhubaneswar showroom."
    ],
    faqs: [
      { question: "Where can I buy a Bosch chimney in Bhubaneswar?", answer: "You can enquire with RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar. Contact the team to confirm the model, current offer price, stock and delivery." },
      { question: "Does the Bosch chimney range include wall-mounted and island models?", answer: "The current catalogue includes a wall-mounted cooker hood model, DWK98IJ60I, and island cooker hood models DIB098G50I and DIB128G50I. Check each product page for exact dimensions and installation details." },
      { question: "What width Bosch chimney should I choose?", answer: "The listed island cooker hood models include 90 cm and 120 cm widths. Choose only after measuring the cooktop area and checking the exact installation dimensions and manufacturer guidance." },
      { question: "Can I enquire about Bosch chimney price in Cuttack?", answer: "Yes. RAJLAXMI ENTERPRISES is based in Bhubaneswar and serves customers in Cuttack too. Enquire with the exact model number for current offer pricing, stock and delivery details." },
      { question: "Can I check chimney installation requirements before buying?", answer: "Yes. Share your kitchen layout and model number with the team, and review the official Bosch installation instructions. Ducting, clearances and suitability should be confirmed for the specific model and kitchen." }
    ]
  },
  "Gas hobs": {
    heading: "Find the right Bosch built-in gas hob for your kitchen",
    intro: "A built-in gas hob should fit the worktop opening and suit the gas connection available at home. The current RAJLAXMI ENTERPRISES catalogue lists Bosch Series 4 and Series 6 gas hob models in 75 cm and 90 cm widths. Compare exact model specifications before planning the cut-out.",
    points: [
      "The Series 4 PNF9B6F20I is listed as a 90 cm gas hob, with stated dimensions of 45 × 915 × 520 mm.",
      "The Series 6 PND7B6G20I and PND7B6F20I are listed as 75 cm gas hobs, with stated dimensions of 45 × 752 × 520 mm.",
      "Measure the countertop and check the manufacturer's cut-out dimensions; overall appliance dimensions are not the same as the cut-out size.",
      "Confirm whether the exact model is compatible with your household LPG or PNG supply and whether any conversion or special installation is required.",
      "Compare finish, controls, burner configuration and safety details on the official model page rather than relying on a generic range description."
    ],
    faqs: [
      { question: "Where can I buy a Bosch gas stove in Bhubaneswar?", answer: "Contact RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar. The team can help you enquire about Bosch built-in gas hobs, current pricing and availability." },
      { question: "What Bosch gas hob widths are listed?", answer: "The current catalogue lists a 90 cm Series 4 model, PNF9B6F20I, and 75 cm Series 6 models, PND7B6G20I and PND7B6F20I. Confirm the latest specifications and availability for each model." },
      { question: "How do I choose the correct size gas hob?", answer: "Measure the available countertop space and compare the exact appliance and cut-out dimensions in the official installation instructions. Ask for confirmation before modifying the worktop." },
      { question: "Are Bosch gas hobs compatible with LPG and PNG?", answer: "Gas compatibility can vary by model and configuration. Confirm the exact model's preset gas type and any approved conversion requirements with Bosch documentation or an authorised service professional before installation." },
      { question: "Can I get Bosch gas hob pricing in Cuttack?", answer: "RAJLAXMI ENTERPRISES serves customers in Bhubaneswar and Cuttack from its Bhubaneswar showroom. Enquire with the model number for the current offer price, stock and delivery details." }
    ]
  },
  "Washing machines": {
    heading: "Compare Bosch front-load washing machines by capacity, Series and price",
    intro: "Choosing a Bosch washing machine starts with the load size you regularly wash. The Rajlaxmi catalogue currently lists front-load models in 8 kg, 9 kg and 10 kg capacities across Series 2, Series 4 and Series 6. Compare the exact model's spin speed, wash functions, dimensions and verified Bosch MRP before enquiring about the current Rajlaxmi price.",
    points: [
      "Bosch 8 kg front-load washing machines: the current catalogue lists WGA1320TIN (Series 4) and WAJ2826DIN (Series 2). Compare their spin speeds and listed wash functions.",
      "Bosch 9 kg washing machines: compare WGA1420TIN, WGA244ZTIN and WGA244ZPIN. These listed models include Series 6 options with different spin speeds and feature sets.",
      "Bosch 10 kg washing machines: compare WGA254ZSIN, WGA254ZPIN and WGA254IRIN. Check each product page for its verified specifications and finish.",
      "Compare Bosch Series 2, Series 4 and Series 6 by the features shown for the exact model; do not assume every Series has the same functions.",
      "The current Rajlaxmi washing-machine selection shown here is front-load. Check with the team if you are looking for a top-load model not listed in this catalogue.",
      "Check the Bosch-published MRP where verified. Rajlaxmi's current offer price, stock and delivery in Bhubaneswar or Cuttack are confirmed on enquiry."
    ],
    faqs: [
      { question: "Where can I buy a Bosch washing machine in Bhubaneswar?", answer: "Enquire with RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar. The team can help compare listed models and confirm the current offer price, stock and delivery." },
      { question: "Which Bosch washing machine capacities are listed by Rajlaxmi?", answer: "The current catalogue lists Bosch front-load washing machines in 8 kg, 9 kg and 10 kg capacities. Open each model page to compare its verified specifications and Bosch-published MRP where available." },
      { question: "Does Rajlaxmi list Bosch top-load washing machines?", answer: "The washing-machine models currently displayed in this catalogue are front-load models. Contact RAJLAXMI ENTERPRISES if you are looking for a specific Bosch top-load model so the team can check its availability." },
      { question: "What is the price of a Bosch 8 kg or 9 kg washing machine?", answer: "The page shows Bosch-published MRP where verified. Rajlaxmi's current offer price, stock and delivery are confirmed on enquiry. Share the exact model number for an accurate quote." },
      { question: "What should I compare before choosing a Bosch front-load washer?", answer: "Compare capacity, maximum spin speed, dimensions and the programmes or functions listed for the exact model. Check the installation space and the manufacturer's product information before purchase." },
      { question: "What is the Bosch washing machine price in Bhubaneswar?", answer: "The page displays Bosch-published MRP where it has been verified. Contact RAJLAXMI ENTERPRISES for the current Rajlaxmi offer price, stock and delivery details." },
      { question: "Can I enquire about Bosch washing machines in Cuttack?", answer: "Yes. RAJLAXMI ENTERPRISES serves customers in Bhubaneswar and Cuttack from its Bhubaneswar showroom. Confirm delivery and availability for your location with the team." },
      { question: "Can I check a washing machine model before visiting the showroom?", answer: "Yes. Share the Bosch model number with RAJLAXMI ENTERPRISES to confirm whether it is available to view at the Bhubaneswar showroom before you travel." }
    ]
  },
  "Refrigerators": {
    heading: "Compare Bosch refrigerators for your kitchen",
    intro: "When choosing a Bosch refrigerator, compare the available capacity and dimensions with your kitchen space, then review the cooling system, freshness features, finish and model-specific specifications.",
    points: [
      "Check refrigerator height and width against the available installation space",
      "Compare Total No Frost models and the freshness features listed on each product page",
      "Review the product details for compressor technology, finish and energy information where published",
      "Confirm the exact model, stock and delivery before arranging a visit"
    ],
    faqs: [
      { question: "Where can I buy Bosch refrigerators in Bhubaneswar?", answer: "Enquire with RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a Bhubaneswar showroom serving Bhubaneswar and Cuttack." },
      { question: "Are Bosch refrigerator prices shown online?", answer: "The catalogue displays Bosch-published MRP where verified. Contact RAJLAXMI ENTERPRISES for the current offer price, availability and delivery details." },
      { question: "Can I check refrigerator availability before visiting?", answer: "Yes. Contact the team with the Bosch model number to confirm stock and whether the model is available to view at the showroom." }
    ]
  },
  "Dishwashers": {
    heading: "Compare Bosch dishwasher models, prices and place settings",
    intro: "Looking for a Bosch dishwasher in India? Compare the Bosch models currently listed by Rajlaxmi Enterprises in Bhubaneswar. The catalogue includes Series 4 and Series 6 options, freestanding, fully integrated and semi-integrated formats, and models with 14 or 15 place settings. Check each model page for verified specifications and Bosch-published MRP, then enquire for Rajlaxmi's current offer price and availability.",
    points: [
      "Freestanding Bosch dishwashers: compare SMS6IKI01I (14 place settings), SMS6HMI01I (15 place settings), SMS46KI03I (15 place settings) and SMS6HVI01I (14 place settings).",
      "Bosch Series 6 dishwasher options include freestanding models such as SMS6IKI01I, SMS6HMI01I, SMS6HVI01I and SMS66GB01I. Compare the features and place settings on each product page.",
      "Built-in Bosch dishwasher choices in the listed range include fully integrated SMV6HMX01I and semi-integrated SMI4IKS00I. Confirm the cabinet format and installation requirements before purchase.",
      "Most listed models are 60 cm wide. Check the exact product dimensions, installation format and kitchen fit in the model specifications.",
      "Compare 14-place and 15-place dishwashers by household load, basket layout, programme options and water consumption where those details are published.",
      "Use the exact model number when comparing Bosch dishwasher prices. The page shows Bosch-published MRP where verified; Rajlaxmi's offer price, stock and delivery are confirmed on enquiry."
    ],
    faqs: [
      { question: "Where can I buy a Bosch dishwasher in Bhubaneswar?", answer: "You can enquire with RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar. Contact the team to confirm the model, current offer price, stock and whether it is available to view." },
      { question: "What is the Bosch dishwasher price in India?", answer: "Bosch dishwasher prices vary by model, Series, place settings and installation format. This catalogue displays Bosch-published MRP where verified. Contact Rajlaxmi Enterprises for the current offer price and availability in Bhubaneswar or Cuttack." },
      { question: "Which Bosch dishwasher models are listed by Rajlaxmi?", answer: "The current catalogue includes Series 4 and Series 6 models, including freestanding, fully integrated and semi-integrated dishwashers. Check the product cards for exact model numbers and specifications." },
      { question: "Does Rajlaxmi have a Bosch Series 6 dishwasher?", answer: "Yes. The listed range includes several Series 6 dishwasher models. Compare the exact model number, place settings, functions and Bosch MRP on this page." },
      { question: "Should I choose a 14-place or 15-place Bosch dishwasher?", answer: "Place settings indicate the dishwasher's rated loading capacity. Consider your household size, cookware and usual daily load, then compare the basket layout and dimensions of the exact model." },
      { question: "Does Rajlaxmi list built-in Bosch dishwashers?", answer: "Yes. The catalogue includes fully integrated and semi-integrated Bosch dishwasher models as well as freestanding options. Confirm the required cabinetry, dimensions and installation details before purchase." },
      { question: "What are the dimensions of a Bosch dishwasher?", answer: "Several listed models are 60 cm wide, but height and depth and installation details can vary. Open the individual product page and check its verified dimensions before planning the space." },
      { question: "Can I enquire about Bosch dishwasher price in Cuttack?", answer: "Yes. RAJLAXMI ENTERPRISES serves customers in Bhubaneswar and Cuttack from its Bhubaneswar showroom. Share the model number to confirm the current offer price, stock and delivery." }
    ]
  }
  ,
  "Ovens & cooking": {
    heading: "Compare Bosch ovens and cooking appliances by the job they do",
    intro: "The cooking category can include built-in ovens and microwaves with different installation formats and functions. Start by identifying whether you need a conventional oven, a microwave or a combination of cooking functions, then compare the exact model's cavity capacity, dimensions, power and programmes.",
    points: [
      "Check whether the product is a built-in oven or a built-in microwave; these appliances serve different cooking needs.",
      "Measure the available cabinet opening and compare it with the exact model's installation dimensions before ordering.",
      "For microwaves, compare cavity capacity, microwave output and grill or automatic-programme functions where listed.",
      "For ovens, review the available heating modes, cleaning method and electrical requirements in the official model documentation.",
      "Use each product detail page for the model-specific specifications; do not assume features are shared across the Bosch range."
    ],
    faqs: [
      { question: "Where can I enquire about Bosch built-in ovens in Bhubaneswar?", answer: "Contact RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar, for current price, stock and delivery enquiries serving Bhubaneswar and Cuttack." },
      { question: "Are Bosch built-in ovens and microwaves the same appliance?", answer: "No. A built-in oven and a built-in microwave have different functions and installation requirements. Check the exact product type and model specifications before choosing." },
      { question: "What should I measure before buying a built-in cooking appliance?", answer: "Measure the cabinet opening and compare it with the manufacturer's installation dimensions for the exact model. Confirm ventilation, electrical and clearance requirements from Bosch documentation before installation." }
    ]
  },
  "Vacuum cleaners": {
    heading: "Choose a Bosch vacuum cleaner for your cleaning routine",
    intro: "Compare the vacuum cleaners listed in the catalogue by their intended format, cleaning surfaces, handling and the accessories supplied with the exact model. Product specifications and included accessories can vary, so use the individual model details rather than assuming every feature applies to the full range.",
    points: [
      "Check the exact vacuum type and whether it suits floors, rugs, upholstery or above-floor cleaning in your home.",
      "Review the model's stated power, filtration and dust-container or bag details where these specifications are published.",
      "Check which floor heads, crevice tools and other accessories are included with the exact model.",
      "Consider storage space, cord or battery arrangements and the weight of the appliance where those details are available.",
      "Confirm the model's current availability and warranty details with RAJLAXMI ENTERPRISES before purchase."
    ],
    faqs: [
      { question: "Where can I buy Bosch vacuum cleaners in Bhubaneswar?", answer: "Enquire with RAJLAXMI ENTERPRISES, a BOSCH BRAND STORE with a showroom in Bhubaneswar serving customers in Bhubaneswar and Cuttack." },
      { question: "What should I compare when choosing a Bosch vacuum cleaner?", answer: "Compare the exact model's vacuum format, cleaning accessories, filtration, dust collection and weight where published. Match these details to the surfaces and cleaning tasks in your home." },
      { question: "Can I confirm Bosch vacuum cleaner price and stock before visiting?", answer: "Yes. Contact RAJLAXMI ENTERPRISES with the model number to confirm current offer price, stock and delivery availability." }
    ]
  }

};

const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function getCategory(slug: string) {
  return categoryPages.find((item) => item.slug === slug);
}

export const revalidate = 3600;

export function generateStaticParams() {
  return categoryPages.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const page = getCategory(category);
  if (!page) return { title: "Category not found" };

  const categoryMetadata: Record<string, { title: string; description: string }> = {
    "Washing machines": {
      title: "Bosch Washing Machine in Bhubaneswar & Cuttack | 8–10 kg Front Load | Rajlaxmi",
      description: "Compare Bosch 8 kg, 9 kg and 10 kg front-load washing machines by Series, spin speed and features at Rajlaxmi Enterprises. Enquire for price in Bhubaneswar and Cuttack."
    },
    "Refrigerators": {
      title: "Bosch Refrigerators & Fridge-Freezers in Bhubaneswar & Cuttack | Rajlaxmi",
      description: "Compare listed Bosch refrigerators and fridge-freezers by layout, storage, dimensions and verified model details. Enquire for current price and delivery in Bhubaneswar or Cuttack."
    },
    "Dishwashers": {
      title: "Bosch Dishwasher Price & Models in Bhubaneswar and Cuttack | Rajlaxmi",
      description: "Compare listed Bosch freestanding and built-in dishwashers by installation format, place settings and verified specifications. Enquire for current price in Bhubaneswar or Cuttack."
    },
    "Ovens & cooking": {
      title: "Bosch Ovens & Cooking Appliances in Bhubaneswar & Cuttack | Rajlaxmi",
      description: "Explore Bosch built-in ovens and cooking appliances. Compare appliance type, capacity, functions and installation dimensions. Enquire with Rajlaxmi Enterprises for Bhubaneswar and Cuttack."
    },
    "Chimneys": {
      title: "Bosch Kitchen Chimneys & Cooker Hoods in Bhubaneswar & Cuttack | Rajlaxmi",
      description: "Explore listed Bosch kitchen chimneys and cooker hoods. Compare wall-mounted and island designs, model widths and verified details. Enquire for price in Bhubaneswar or Cuttack."
    },
    "Gas hobs": {
      title: "Bosch Gas Hobs & Built-In Cooktops in Bhubaneswar & Cuttack | Rajlaxmi",
      description: "Compare listed Bosch built-in gas hobs by model, width and verified specifications. Check exact worktop and gas compatibility details, then enquire for price in Bhubaneswar or Cuttack."
    },
    "Vacuum cleaners": {
      title: "Bosch Vacuum Cleaners in Bhubaneswar & Cuttack | Rajlaxmi",
      description: "Explore Bosch vacuum cleaners and compare model specifications, cleaning accessories and features. Enquire with Rajlaxmi Enterprises for price and availability in Bhubaneswar and Cuttack."
    }
  };
  const metadata = categoryMetadata[page.category];
  const title = metadata?.title || `${page.title.replace(" in Bhubaneswar", "")} in Bhubaneswar & Cuttack | Rajlaxmi`;
  const description = metadata?.description || `Explore Bosch ${page.category.toLowerCase()} at Rajlaxmi Enterprises. Compare model details and verified specifications; enquire for current price and availability in Bhubaneswar and Cuttack.`;
  const canonical = `/bosch/${page.slug}`;

  return {
    title: { absolute: title },
    description,
    keywords: page.category === "Washing machines" ? [
      "Bosch washing machine",
      "Bosch washing machine price",
      "Bosch front load washing machine",
      "Bosch washing machine 8kg",
      "Bosch washing machine 9kg",
      "Bosch 9kg washing machine",
      "Bosch washing machine 10kg",
      "Bosch washing machine 8kg front load",
      "Bosch Series 2 washing machine",
      "Bosch Series 4 washing machine",
      "Bosch Series 6 washing machine",
      "Bosch washing machine specifications",
      "Bosch washing machine Bhubaneswar",
      "Bosch washing machine Cuttack",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : page.category === "Dishwashers" ? [
      "Bosch dishwasher",
      "Bosch dishwasher price",
      "Bosch dishwasher price in India",
      "Bosch dishwasher models and prices",
      "Bosch dishwasher India",
      "Bosch dishwasher machine",
      "Bosch dishwashing machine",
      "Bosch Series 6 dishwasher",
      "Bosch Series 4 dishwasher",
      "Bosch 14 place dishwasher",
      "Bosch 15 place dishwasher",
      "Bosch 14 place setting dishwasher",
      "Bosch 15 place setting dishwasher",
      "Bosch freestanding dishwasher",
      "Bosch built in dishwasher",
      "Bosch inbuilt dishwasher",
      "Bosch dishwasher dimensions",
      "Bosch dishwasher Bhubaneswar",
      "Bosch dishwasher Cuttack",
      "Bosch dishwasher showroom",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : page.category === "Refrigerators" ? [
      "Bosch refrigerator",
      "Bosch fridge",
      "Bosch refrigerator price",
      "Bosch double door refrigerator",
      "Bosch fridge freezer",
      "Bosch frost free refrigerator",
      "Bosch refrigerator Bhubaneswar",
      "Bosch refrigerator Cuttack",
      "Bosch fridge showroom Bhubaneswar",
      "Bosch refrigerator price Cuttack",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : page.category === "Chimneys" ? [
      "Bosch chimney",
      "Bosch kitchen chimney",
      "Bosch cooker hood",
      "Bosch chimney price",
      "Bosch wall mounted chimney",
      "Bosch island chimney",
      "Bosch chimney Bhubaneswar",
      "Bosch chimney Cuttack",
      "Bosch cooker hood Bhubaneswar",
      "Bosch chimney showroom",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : page.category === "Gas hobs" ? [
      "Bosch gas hob",
      "Bosch hob",
      "Bosch gas stove",
      "Bosch built in gas hob",
      "Bosch 4 burner gas hob",
      "Bosch gas hob price",
      "Bosch gas hob Bhubaneswar",
      "Bosch gas hob Cuttack",
      "Bosch hob showroom",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : page.category === "Ovens & cooking" ? [
      "Bosch built in oven",
      "Bosch microwave oven",
      "Bosch cooking appliances",
      "Bosch oven Bhubaneswar",
      "Bosch oven Cuttack",
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ] : [
      `Bosch ${page.category.toLowerCase()} Bhubaneswar`,
      `Bosch ${page.category.toLowerCase()} Cuttack`,
      "RAJLAXMI ENTERPRISES",
      "BOSCH BRAND STORE",
    ],
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: `${siteUrl}${canonical}`,
      title,
      description,
      siteName: "RAJLAXMI ENTERPRISES",
      locale: "en_IN",
    },
  };
}

export default async function BoschCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const page = getCategory(category);
  if (!page) notFound();

  const products = catalogueProducts.filter((product) => {
    if (page.category === "Chimneys") return product.officialUrl.includes("/built-in-hoods/");
    if (page.category === "Gas hobs") return product.officialUrl.includes("/gas-hobs/");
    return product.category === page.category;
  });

  const guide = categoryGuides[page.category];
  const structuredData = [
    ...(guide ? [{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    }] : []),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.title,
      description: page.intro,
      url: `${siteUrl}/bosch/${page.slug}`,
      about: { "@type": "Thing", name: `BOSCH HOME ${page.category}` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/catalogue/${product.model.toLowerCase()}`,
          name: `Bosch ${product.name}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Bosch catalogue", item: `${siteUrl}/catalogue` },
        { "@type": "ListItem", position: 3, name: page.category, item: `${siteUrl}/bosch/${page.slug}` },
      ],
    },
  ];

  return (
    <main className="catalogue-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className="catalogue-topline">
        <a className="catalogue-back" href="/">← RAJLAXMI ENTERPRISES</a>
        <span>BOSCH BRAND STORE</span>
      </div>
      <section className="catalogue-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> BOSCH HOME · {page.category.toUpperCase()}</p>
        <h1>{page.title.replace(" in Bhubaneswar", "")}<br /><em>in Bhubaneswar.</em></h1>
        <p>{page.intro}</p>
        <div className="catalogue-meta">
          <span>{products.length} LISTED MODELS</span>
          <span>SERVING BHUBANESWAR &amp; CUTTACK</span>
        </div>
      </section>
      <section className="catalogue-browser">
        <div className="catalogue-toolbar">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> EXPLORE THE RANGE</p>
            <h2>Bosch {page.category}</h2>
          </div>
          <a className="text-link" href="/catalogue">View all catalogue categories →</a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.model}>
              <a className="product-image" href={`/catalogue/${product.model.toLowerCase()}`}>
                <img src={product.image} alt={product.imageAlt} loading="lazy" decoding="async" />
                <span className="product-image-cta">View product ↗</span>
              </a>
              <div className="product-card-copy">
                <div className="product-card-meta">
                  <span>{product.categoryLabel} / {product.series}</span>
                  <span>MODEL {product.model}</span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <div className="product-highlights">
                  {product.highlights.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="product-price-block">
                  <div className="product-price-line">
                    <span>Bosch MRP</span>
                    <strong>{product.manufacturerMrp != null ? formatRupees(product.manufacturerMrp) : "MRP on enquiry"}</strong>
                  </div>
                  <div className="product-price-line retailer-price">
                    <span>RAJLAXMI ENTERPRISES offer price</span>
                    <strong>Enquire for price</strong>
                  </div>
                </div>
                <div className="product-card-bottom">
                  <span>Stock &amp; delivery on enquiry</span>
                  <a href={`/catalogue/${product.model.toLowerCase()}`}>View details ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {guide && (
        <section className="catalogue-note-panel">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> BUYING GUIDE · {page.category.toUpperCase()}</p>
            <h2>{guide.heading}</h2>
          </div>
          <div>
            <p>{guide.intro}</p>
            <ul>{guide.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> COMMON QUESTIONS</p>
            {guide.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <section className="catalogue-note-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> LOCAL BOSCH HOME APPLIANCE ENQUIRIES</p>
          <h2>Visit or enquire.<br /><em>Choose with confidence.</em></h2>
        </div>
        <div>
          <p>{page.localCopy}</p>
          <a className="button button-dark" href="/#contact">Enquire for price &amp; availability ↗</a>
        </div>
      </section>
      <section className="catalogue-source-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> MORE BOSCH CATEGORIES</p>
          <h2>Explore the<br /><em>collection.</em></h2>
        </div>
        <div className="catalogue-source-list">
          {categoryPages.filter((item) => item.slug !== page.slug).map((item) => (
            <a key={item.slug} href={`/bosch/${item.slug}`}>
              <span>{item.category}</span>
              <strong>Explore ↗</strong>
            </a>
          ))}
        </div>
      </section>
      <footer className="catalogue-footer">
        <a href="/">RAJLAXMI<span>.</span> ENTERPRISES</a>
        <span>BOSCH HOME · Serving Bhubaneswar &amp; Cuttack</span>
        <a href="/catalogue">Full product catalogue ↗</a>
      </footer>
    </main>
  );
}
