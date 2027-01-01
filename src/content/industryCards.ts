import { Droplets, House, Wind, Wrench, type LucideIcon } from "lucide-react";
import hvacHeroImg from "@/assets/images/hvac_hero_van_clean_1798732402177.jpg";
import plumbingHeroImg from "@/assets/images/plumbing_hero_van_1798732854828.jpg";
import roofingHeroImg from "@/assets/images/roofing_hero_truck_1798733129987.jpg";
import septicHeroImg from "@/assets/images/septic_hero_bright_right_1798375665946.jpg";

export interface IndustryCardItem {
  id: string;
  name: string;
  benefit: string;
  imgSrc: string;
  imgAlt: string;
  icon: LucideIcon;
  href: string;
}

export const industryCards: IndustryCardItem[] = [
  {
    id: "septic",
    name: "Septic",
    benefit: "Never miss a pump-out or backup call",
    imgSrc: septicHeroImg,
    imgAlt: "Septic service truck ready for pump-out and emergency backup calls",
    icon: Droplets,
    href: "/septic",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    benefit: "Urgent leaks and bookings handled 24/7",
    imgSrc: plumbingHeroImg,
    imgAlt: "Plumbing service van ready for urgent leak and repair calls",
    icon: Wrench,
    href: "/plumbing",
  },
  {
    id: "roofing",
    name: "Roofing",
    benefit: "Answer storm and estimate calls from the roof",
    imgSrc: roofingHeroImg,
    imgAlt: "Roofing crew truck ready for storm damage and estimate calls",
    icon: House,
    href: "/roofing",
  },
  {
    id: "hvac",
    name: "HVAC",
    benefit: "Book heating and cooling calls day and night",
    imgSrc: hvacHeroImg,
    imgAlt: "HVAC service van ready for heating and cooling service calls",
    icon: Wind,
    href: "/hvac",
  },
];
