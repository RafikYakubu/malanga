export type PropertyType = "land" | "home" | "rental";

export type Property = {
  id: string; // also the page address: /properties/<id>
  type: PropertyType;
  title: string;
  location: string;
  price: string;
  priceNote?: string; // for example an installment option
  details?: string; // short summary shown on the card
  features?: string[]; // checklist shown on the detail page
  description?: string; // directions or extra info
  image?: string; // cover photo, for example "/images/properties/plot-1.jpg"
  gallery?: string[]; // extra photos for the detail page (falls back to image)
  available: boolean;
};

export const typeLabels: Record<PropertyType, string> = {
  land: "Land & plot",
  home: "Home for sale",
  rental: "Rental",
};

// Builds ["/images/properties/airport-1.jpg", ..., "/images/properties/airport-10.jpg"]
const numbered = (name: string, count: number, ext = "jpg") =>
  Array.from(
    { length: count },
    (_, i) => `/images/properties/${name}-${i + 1}.${ext}`
  );

// To add a listing, copy one block, change the values and give it a new id.
// Photos: save them in public/images/properties/ and uncomment the image line.
export const properties: Property[] = [
  {
    id: "airport-home",
    type: "home",
    title: "3-bedroom home, Airport Main Road",
    location: "Airport Main Road, Tamale",
    // TODO: confirm the price with the client. The notes said GH₵ 170,000
    // cash or GH₵ 1,800,000 over 3 months, which doesn't add up.
    price: "Price on request",
    details: "3 bedrooms, fully furnished",
    features: ["3 bedrooms", "Fully furnished", "Ultra-modern finish"],
    description:
      "On the Airport Main Road, directly behind Dungu Katariga Road.",
    image: "/images/properties/airport-1.jpeg",
    gallery: [
  "/images/properties/airport-1.jpeg",
  "/images/properties/airport-2.jpeg",
  "/images/properties/airport-3.jpeg",
  "/images/properties/airport-4.jpeg",
  "/images/properties/airport-5.webp",
  "/images/properties/airport-6.jpeg",
  "/images/properties/airport-7.jpeg",
  "/images/properties/airport-8.jpeg",
  "/images/properties/airport-9.jpeg",
  "/images/properties/airport-10.jpeg",
],
    available: true,
  },
  {
    id: "savanna-town-houses",
    type: "home",
    title: "Savanna Town Houses, Kanvili",
    location: "Kanvili, Tamale",
    price: "GH₵ 1,500,000",
    priceNote: "GH₵ 1,600,000 with a 3-month installment plan",
    details: "3 bedrooms plus 1-bedroom boys’ quarters, fully furnished",
    features: [
      "3 bedrooms",
      "1-bedroom boys’ quarters",
      "Fully furnished",
    ],
    description:
      "Directly opposite the Mahgaz Royal Hotel on the Big Push Road, 7 minutes’ drive from King David Junction.",
    image: "/images/properties/savannah-1.jpeg",
    gallery: [
  "/images/properties/savannah-1.jpeg",
  "/images/properties/savannah-2.webp",
  "/images/properties/savannah-3.jpeg",
  "/images/properties/savannah-4.jpeg",
  "/images/properties/savannah-5.webp",
  "/images/properties/savannah-6.jpeg",
  "/images/properties/savannah-7.jpeg",
  "/images/properties/savannah-8.jpeg",
  "/images/properties/savannah-9.jpeg",
  "/images/properties/savannah-10.jpeg",
],

    available: true,
  },
  {
    id: "kumbungu-apartment",
    type: "rental",
    title: "1-bedroom apartment, Kumbungu New Town",
    location: "Kumbungu New Town",
    price: "GH₵ 600 per month",
    details: "Single bedroom, kitchen, POP ceiling, tiles, toilet and bath",
    features: [
      "1 bedroom",
      "Kitchen",
      "POP ceiling",
      "Tiled floors",
      "Toilet and bath",
    ],
    description: "Behind the Chief’s Palace.",
    image: "/images/properties/kumbungu-rent-1.jpeg",
    gallery: [
  "/images/properties/kumbungu-rent-1.jpeg",
  "/images/properties/kumbungu-rent-2.jpeg",
  "/images/properties/kumbungu-rent-3.jpeg",
  "/images/properties/kumbungu-rent-4.jpeg",
  "/images/properties/kumbungu-rent-5.jpeg",
],
    available: true,
  },
  {
    id: "adenta-plot",
    type: "land",
    title: "Residential plot, Adenta Malejor",
    location: "Adenta Malejor, Greater Accra",
    price: "GH₵ 75,000 to 100,000",
    // TODO: confirm the unit for the plot size (feet?)
    details: "Plot size: 35 x 80",
    image: "/images/properties/adenta-plot-1.webp",
    gallery: [
  "/images/properties/adenta-plot-1.webp",
  "/images/properties/adenta-plot-2.webp", 
  "/images/properties/adenta-plot-3.webp",
  "/images/properties/adenta-plot-4.webp",   
],
    available: true,
  },
  {
    id: "nyankpala-plots",
    type: "land",
    title: "Residential or hostel plots, Nyankpala SHS",
    location: "Nyankpala, Tamale",
    price: "GH₵ 9,500",
    // TODO: confirm the unit for the plot size (feet?)
    details: "Plot size: 100 x 90",
    image: "/images/properties/nyc-plot-1.jpeg",
    gallery: [
  "/images/properties/nyc-plot-1.jpeg",
  "/images/properties/nyc-plot-2.jpeg",
  "/images/properties/nyc-plot-3.jpeg",
    ],
    available: true,
  },
  {
    id: "sagnarigu-plot",
    type: "land",
    title: "Residential plot, Sagnarigu District",
    location: "Sagnarigu, Tamale",
    price: "GH₵ 18,000",
    // TODO: add the plot size
    image: "/images/properties/sagnarigu-plot-1.jpeg",
    gallery: [
  "/images/properties/sagnarigu-plot-1.jpeg",
  "/images/properties/sagnarigu-plot-2.jpeg",
  "/images/properties/sagnarigu-plot-3.jpeg",
  "/images/properties/sagnarigu-plot-4.jpeg",
  "/images/properties/sagnarigu-plot-5.jpeg",
    ],
    available: true,
  },
];