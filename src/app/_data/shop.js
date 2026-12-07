// The shop's details: name, address, phone, Instagram, opening hours and map. The footer and the
// Contact Us page both show them, so they live here once.

export const SHOP_NAME = "The Pet Bodega";

export const ADDRESS = {
  street: "109 E Prospect Ave",
  city: "Mt Prospect, IL 60056",
  // The shop on Google Maps.
  href: "https://share.google/NzzMfuacDRT21yZvV",
};

export const PHONE = {
  label: "847.222.8005",
  href: "tel:+18472228005",
};

export const INSTAGRAM = {
  label: "@the.pet.bodega",
  href: "https://www.instagram.com/the.pet.bodega/",
};

export const HOURS = [
  { day: "Sun", time: "Closed" },
  { day: "Mon", time: "10am - 7pm" },
  { day: "Tues", time: "9am - 7pm" },
  { day: "Wed", time: "10am - 7pm" },
  { day: "Thurs", time: "9am - 7pm" },
  { day: "Fri", time: "9am - 7pm" },
  { day: "Sat", time: "9am - 5pm" },
];

// Google's embeddable map of the shop's Google listing (its name, rating and reviews), copied from
// Google Maps → the listing → Share → Embed a map. No API key needed.
export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2962.1356845465343!2d-87.93717168725114!3d42.06171095377675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fba00365a6a85%3A0x185b5d692fa1e1d7!2sThe%20Pet%20Bodega!5e0!3m2!1sen!2sus!4v1796655005945!5m2!1sen!2sus";
