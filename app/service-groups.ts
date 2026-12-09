import { services } from "./content";

const groups = [
  {
    slug: "modular-and-storage",
    name: "Modular Kitchens & Storage",
    introduction: "Explore modular kitchens, wardrobes and storage units shaped around the way you use your home.",
    image: "/nexnid/services/service-projects/wardrobe.jpg",
    serviceSlugs: ["modular-kitchen", "wardrobe", "crockery-unit", "space-saving-furniture"],
  },
  {
    slug: "room-design-and-furniture",
    name: "Room Design & Furniture",
    introduction: "Explore furniture and room-specific design for living areas, bedrooms and entryways.",
    image: "/nexnid/services/service-projects/tv_unit.jpg",
    serviceSlugs: ["tv-unit", "study-table", "foyer-design", "kids-bedroom", "movable-furniture"],
  },
  {
    slug: "finishes-and-fixtures",
    name: "Finishes & Fixtures",
    introduction: "Explore ceilings, wall finishes, bathroom layouts and stair design as part of your interior scope.",
    image: "/nexnid/services/service-projects/false_celing.jpg",
    serviceSlugs: ["false-ceiling", "wall-paint", "bathroom-design", "stair-design"],
  },
];

export const serviceGroups = groups.map(({ serviceSlugs, ...group }) => ({
  ...group,
  href: `/services/${group.slug}/`,
  services: services.filter(service => serviceSlugs.includes(service.slug)),
}));
