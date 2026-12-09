export const company = {
  name: "Nexnid",
  url: "https://nexnid.com",
  logo: "/nexnid/logo-light.png",
  favicon: "/nexnid/favicon.ico",
  email: "wecare@nexnid.com",
  phone: "+91 95796-68141",
  phoneHref: "tel:+919579668141",
  location: "Thane, Mumbai, Maharashtra",
  description: "Nexnid is a Mumbai-based interior design studio delivering full-home interiors, renovations and modular solutions.",
} as const;

export function whatsapp(message: string) {
  return "https://wa.me/919579668141?text=" + encodeURIComponent(message);
}

export const consultationUrl = whatsapp("Hi, I would like to book a free consultation");
export const enquiryUrl = "/contact/#enquiry";
export const demoEnquiryHref = "#enquiry";

export const navigation = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Services", "/services/"],
  ["Packages", "/packages/"],
  ["Projects", "/projects/"],
  ["Contact", "/contact/"],
] as const;

export const demoNavigation = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Packages", "#packages"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
] as const;

export const estimates = [
  ["Full Interior", "/estimate/"],
  ["Kitchen", "/estimate-kitchen/"],
] as const;

export const companyLinks = [
  ["FAQs", "/faq/"],
  ["Refer Us", "/refer-us/"],
  ["Careers", "/careers/"],
] as const;

const serviceImage = (file: string) => "/nexnid/services/service-projects/" + file + ".jpg";

export const services = [
  { slug: "modular-kitchen", name: "Modular Kitchen", image: serviceImage("modular_kitchen"), description: "Bespoke modular kitchens with base and wall units, organized storage, and hardware and finishes selected for your package." },
  { slug: "wardrobe", name: "Wardrobe", image: serviceImage("wardrobe"), description: "Custom wardrobes with shelving, hanging space and drawers. Nexnid’s packages list hinged, sliding and walk-in options." },
  { slug: "crockery-unit", name: "Crockery Unit", image: serviceImage("crockery_unit"), description: "Storage and display for crockery, glassware and everyday dining essentials." },
  { slug: "space-saving-furniture", name: "Space Saving Furniture", image: serviceImage("space_saving_furniture") },
  { slug: "tv-unit", name: "TV Unit", image: serviceImage("tv_unit"), description: "Media units with open and closed storage and cable management. Packages also offer feature panels and ambient lighting." },
  { slug: "study-table", name: "Study Table", image: serviceImage("study_table") },
  { slug: "false-ceiling", name: "False Ceiling", image: serviceImage("false_celing"), description: "False ceilings and lighting concepts, from basic LED cove lighting to layered ceilings and feature lights." },
  { slug: "foyer-design", name: "Foyer Design", image: serviceImage("foyer_design"), description: "Entry consoles, shoe storage and decorative wall panels or mirrors, depending on the site plan and package." },
  { slug: "kids-bedroom", name: "Kids Bedroom", image: serviceImage("kids_bedroom") },
  { slug: "wall-paint", name: "Wall Paint", image: serviceImage("wall_paint"), description: "Interior painting and wall finishes, with accent wall options in Nexnid’s published package scopes." },
  { slug: "bathroom-design", name: "Bathroom Design", image: serviceImage("bathroom"), description: "Bathroom layouts with package options for vanity modules, mirror cabinets and integrated storage where applicable." },
  { slug: "stair-design", name: "Stair Design", image: serviceImage("stair_design") },
  { slug: "movable-furniture", name: "Movable Furniture" },
] satisfies { slug: string; name: string; image?: string; description?: string }[];

export const serviceScope = [
  "Modular kitchens and wardrobes",
  "Custom furniture design and fabrication",
  "False ceilings and lighting concepts",
  "Wall finishes and painting",
  "Electrical, plumbing and on-site installation",
] as const;

export const categories = ["All", "Architecture", "Decor", "Outdoor", "Interiors", "Residential"] as const;
export type Category = (typeof categories)[number];
type Project = { slug: string; name: string; location: string; category: Exclude<Category, "All">; image?: string };

export const projects: Project[] = [
  { slug: "thane-family-residence", name: "Thane Family Residence", location: "Thane West, Maharashtra", category: "Architecture", image: "/nexnid/projects/portrait/pic1.jpg" },
  { slug: "powai-modern-apartment", name: "Powai Modern Apartment", location: "Powai, Mumbai", category: "Decor", image: "/nexnid/projects/portrait/pic2.jpg" },
  { slug: "mulund-smart-kitchen", name: "Mulund Smart Kitchen", location: "Mulund West, Mumbai", category: "Outdoor", image: "/nexnid/projects/portrait/pic3.jpg" },
  { slug: "vasant-vihar-residence", name: "Vasant Vihar Residence", location: "Vasant Vihar, Thane", category: "Interiors", image: "/nexnid/projects/portrait/pic4.jpg" },
  { slug: "navi-mumbai-bathroom-refresh", name: "Navi Mumbai Bathroom Refresh", location: "Nerul, Navi Mumbai", category: "Residential", image: "/nexnid/projects/portrait/pic5.jpg" },
  { slug: "ghodbunder-premium-living", name: "Ghodbunder Premium Living", location: "Ghodbunder Road, Thane", category: "Interiors", image: "/nexnid/projects/portrait/pic6.jpg" },
  { slug: "kolshet-road-living-room", name: "Kolshet Road Living Room", location: "Kolshet Road, Thane", category: "Outdoor", image: "/nexnid/projects/portrait/pic7.jpg" },
  { slug: "ghatkopar-compact-home", name: "Ghatkopar Compact Home", location: "Ghatkopar East, Mumbai", category: "Decor" },
  { slug: "wagle-estate-office-studio", name: "Wagle Estate Office Studio", location: "Wagle Estate, Thane", category: "Architecture" },
  { slug: "dosti-greens-apartment", name: "Dosti Greens Apartment", location: "Balkum, Thane", category: "Outdoor" },
  { slug: "majiwada-dining-space", name: "Majiwada Dining Space", location: "Majiwada, Thane", category: "Decor" },
  { slug: "hiranandani-estate-home", name: "Hiranandani Estate Home", location: "Hiranandani Estate, Thane", category: "Architecture" },
];

export const process = [
  ["Meet the Designer", "Discuss your vision, requirements and how you use the space with Nexnid’s design team."],
  ["Design Finalization", "Review the design and materials with your designer and finalize the project scope."],
  ["Place the Order", "Approve the design and confirm the order with a deposit."],
  ["Factory Production and Installation", "Nexnid’s team manages fabrication and on-site installation."],
  ["Handover and Move-In", "Complete the final inspection and share feedback before moving in."],
] as const;

export const planningProcess = [
  { title: "Discovery", text: "Set the design brief, budget, site constraints and milestones together.", image: "/nexnid/discovery.jpg" },
  { title: "Design", text: "Review concept and material boards, then confirm the detailed drawings.", image: "/nexnid/design.jpg" },
  { title: "Build", text: "A dedicated team coordinates vendors, tracks quality and keeps you updated.", image: "/nexnid/interior_work.jpg" },
  { title: "Handover", text: "Resolve outstanding items, complete styling and review the maintenance guide.", image: "/nexnid/hand_over.jpg" },
] as const;

export const approach = [
  { title: "Single-point ownership", text: "One team takes responsibility from concept through completion." },
  { title: "Material selection", text: "Nexnid considers durability, maintenance and appearance when selecting finishes." },
  { title: "Detail-led execution", text: "The team coordinates drawings with site conditions and checks joints, alignments and hardware." },
  { title: "Transparent process", text: "A defined scope, staged payments and milestone approvals guide the work." },
] as const;

export const statistics = [
  { value: 200, suffix: "+", label: "Homes transformed" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 5, label: "Cities served" },
];

export const testimonials = [
  { name: "Homeowner, Thane", project: "2 BHK Home Client", quote: "Nexnid turned our apartment into a calm, functional home with smart storage, clear timelines, and excellent finishing quality." },
  { name: "Homeowner, Mumbai", project: "Apartment Renovation Client", quote: "The team was willing to go the extra mile at every stage, from design revisions to the final handover. The process felt smooth and well managed." },
  { name: "Family Home, Navi Mumbai", project: "Full Interior Client", quote: "We appreciated the thoughtful layouts, practical material suggestions, and the way the Nexnid team kept us updated throughout execution." },
  { name: "Working Professional, Powai", project: "Modular Kitchen Client", quote: "Our kitchen now feels brighter, more efficient, and much easier to maintain. The detailing and communication were strong from start to finish." },
] as const;

export const faqs = [
  ["Why should I choose Nexnid for my home interiors?", "Nexnid combines design with execution. Its designers work with you to understand how you live and shape the space around your preferences."],
  ["What services does Nexnid offer?", "Nexnid lists bespoke kitchens and wardrobes, custom furniture, false ceilings and lighting, painting and wall finishes, plus electrical, plumbing and installation services."],
  ["How does the Nexnid design process work?", "The team starts with discovery. You review 3D designs and material options, approve the plan and budget, then Nexnid manages fabrication and installation through handover."],
  ["What is the typical project timeline?", "Nexnid’s FAQ lists 30–45 days for modular interiors and 60–90 days for full-home interiors, depending on scale and complexity. Confirm the schedule for your specific scope."],
  ["How much do Nexnid interiors cost?", "The cost depends on scope, materials and finishes. Nexnid prepares a tailored quote after consultation."],
  ["Is there a consultation fee?", "The initial consultation is free. If you proceed after the site measurement, Nexnid says a design fee applies and is credited against the project cost."],
  ["Can Nexnid design just one room or a small space?", "Yes. Nexnid works on individual rooms as well as compact homes and studios."],
  ["Are the designs customizable?", "Yes. Nexnid develops designs around your preferences, space and lifestyle."],
  ["Does Nexnid manufacture furniture?", "Yes. Nexnid says it operates its own manufacturing unit."],
  ["What happens if my home possession gets delayed?", "Nexnid coordinates with your possession date and begins work when your site is ready."],
  ["Do you offer warranty or after-sales service?", "Nexnid publishes manufacturing-defect warranties of 5 years for Essentia, 7 for Elgenza and 10 for Luxuria. Each tier lists its own maintenance terms."],
  ["How can I get started with Nexnid?", "Request a free consultation or call Nexnid to discuss your space and project requirements."],
] as const;
