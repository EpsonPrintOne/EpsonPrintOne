import { plans, type Plan } from "./plans";

/** Single source of truth for the "Escape the Heat" free-gift promotion. */
export const escapeTheHeat = {
  slug: "escape-the-heat",
  title: "Escape the Heat for Your Holidays",
  giftName: "JisuLife Life9 Portable Fan",
  giftValue: 39.9,
  /** First plan (by plans.ts order) that qualifies; every plan after it also qualifies. */
  minimumPlanSlug: "lite-plus",
  images: {
    hero: "/images/promotions/escape-the-heat/escape-the-heat-holiday.jpg",
    heroAlt:
      "Escape the heat for your holidays - free JisuLife Life9 Portable Fan worth $39.90 with every PrintOne Lite Plus subscription and above",
    secondary: "/images/promotions/escape-the-heat/escape-the-heat-beach.jpg",
    secondaryAlt:
      "Free JisuLife Life9 Fan worth $39.90 with PrintOne Lite Plus and above, while stocks last",
    giftPhotos: [
      {
        src: "/images/promotions/escape-the-heat/jisulife-life9-front.jpg",
        alt: "JisuLife Handheld Fan Life9 retail box - front",
      },
      {
        src: "/images/promotions/escape-the-heat/jisulife-life9-back.jpg",
        alt: "JisuLife Handheld Fan Life9 retail box - back, showing product features",
      },
      {
        src: "/images/promotions/escape-the-heat/jisulife-life9-side.jpg",
        alt: "JisuLife Handheld Fan Life9 retail box - side, showing 9 turbine fan blades",
      },
    ],
  },
  /** Taken from the product packaging. */
  giftFeatures: [
    "Ultra-powerful wind from 9 turbine fan blades",
    "5-speed wind adjustment",
    "5,000mAh battery with up to 18 hours of use",
    "Compact and portable, USB-C charging",
    "Safety lock",
  ],
};

const minimumIndex = plans.findIndex((plan) => plan.slug === escapeTheHeat.minimumPlanSlug);

export const eligiblePlans: Plan[] = plans.slice(minimumIndex);
export const ineligiblePlans: Plan[] = plans.slice(0, minimumIndex);

export const formatGiftValue = (value: number) => `$${value.toFixed(2)}`;
