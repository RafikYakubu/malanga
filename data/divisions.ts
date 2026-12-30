import { HardHat, Building2, Boxes, type LucideIcon } from "lucide-react";
import type { Photo } from "@/components/ImageGallery";

// Builds three photo entries: <folder>-1.jpg, <folder>-2.jpg, <folder>-3.jpg
const photos = (folder: string, label: string): Photo[] =>
  [1, 2, 3].map((n) => ({
    src: `/images/services/${folder}-${n}.jpg`,
    alt: `${label}, photo ${n}`,
  }));

export type Division = {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  items: string[];
  images: Photo[];
};

// TODO: confirm each division's wording and list with Malanga 1.
export const divisions: Division[] = [
  {
    id: "construction",
    icon: HardHat,
    title: "Construction & Development",
    text: "We build houses, from the first foundation to the finished structure.",
    // TODO: ask what else is included (renovations, commercial, turnkey estates)
    items: ["House construction, from foundation to finish"],
    images: [
      {
        src: "/images/services/construction-1.jpg",
        alt: "House construction by Malanga 1, photo 1",
      },
      {
        src: "/images/services/construction-2.webp",
        alt: "House construction by Malanga 1, photo 2",
      },
      {
        src: "/images/services/construction-3.jpg",
        alt: "House construction by Malanga 1, photo 3",
      },
    ],
  },
  {
    id: "real-estate",
    icon: Building2,
    title: "Real Estate Services",
    text: "We sell verified land and plots and homes, and offer houses for rent, with complete documentation on every transaction.",
    items: ["Land and plots for sale", "Homes for sale", "Houses for rent"],
    images: photos("real-estate", "Land and homes from Malanga 1"),
  },
  {
    id: "materials",
    icon: Boxes,
    title: "Construction Material Supply",
    text: "We supply sea sand for construction projects and deliver it to your site.",
    items: ["Sea sand supply", "Delivery to your site"],
    images: photos("materials", "Sea sand supply by Malanga 1"),
  },
];