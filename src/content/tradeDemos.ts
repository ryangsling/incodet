import hvacHeroImg from "@/assets/images/hvac_hero_van_clean_1798732402177.jpg";
import plumbingHeroImg from "@/assets/images/plumbing_hero_van_1798732854828.jpg";
import roofingHeroImg from "@/assets/images/roofing_hero_truck_1798733129987.jpg";
import septicHeroImg from "@/assets/images/septic_hero_bright_right_1798375665946.jpg";
import { HVAC_CONFIG } from "@/config/hvac";
import { PLUMBING_CONFIG } from "@/config/plumbing";
import { ROOFING_CONFIG } from "@/config/roofing";
import { SEPTIC_CONFIG } from "@/config/septic";

export type TradeDemo = {
  id: string;
  trade: string;
  business: string;
  agent: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
};

export const tradeDemos: TradeDemo[] = [
  {
    id: "septic",
    trade: "Septic",
    business: SEPTIC_CONFIG.demoCompany,
    agent: SEPTIC_CONFIG.productName,
    description:
      "Live septic demo handling emergency backup triage, ZIP checks, and pump-out requests 24/7.",
    url: SEPTIC_CONFIG.demoUrl,
    image: septicHeroImg,
    imageAlt: `${SEPTIC_CONFIG.demoCompany} septic truck preview`,
  },
  {
    id: "plumbing",
    trade: "Plumbing",
    business: PLUMBING_CONFIG.demoCompany,
    agent: PLUMBING_CONFIG.productName,
    description:
      "Live plumbing demo answering urgent leak calls, service questions, and appointment requests.",
    url: PLUMBING_CONFIG.demoUrl,
    image: plumbingHeroImg,
    imageAlt: `${PLUMBING_CONFIG.demoCompany} plumbing van preview`,
  },
  {
    id: "roofing",
    trade: "Roofing",
    business: ROOFING_CONFIG.demoCompany,
    agent: ROOFING_CONFIG.productName,
    description:
      "Live roofing demo capturing storm damage details, roof types, and inspection windows.",
    url: ROOFING_CONFIG.demoUrl,
    image: roofingHeroImg,
    imageAlt: `${ROOFING_CONFIG.demoCompany} roofing truck preview`,
  },
  {
    id: "hvac",
    trade: "HVAC",
    business: HVAC_CONFIG.demoCompany,
    agent: HVAC_CONFIG.productName,
    description:
      "Live HVAC demo sorting no-cool and no-heat calls and booking service windows around the clock.",
    url: HVAC_CONFIG.demoUrl,
    image: hvacHeroImg,
    imageAlt: `${HVAC_CONFIG.demoCompany} HVAC van preview`,
  },
];
