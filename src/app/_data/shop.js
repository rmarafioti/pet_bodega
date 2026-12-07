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

// Google's embeddable map of the address: no API key needed.
export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=109+E+Prospect+Ave,+Mt+Prospect,+IL+60056&output=embed";
