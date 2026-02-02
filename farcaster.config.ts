const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const farcasterConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: ""
  },
  miniapp: {
    version: "1",
    name: "Daily Check-In",
    subtitle: "Simple daily streak tracker",
    description: "Check in once per day to build a streak. No transactions.",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/icon.png`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: "#0b0c10",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "utility",
    tags: ["daily", "check-in", "streak", "habit"],
    heroImageUrl: `${ROOT_URL}/splash.png`,
    tagline: "Check in once per day.",
    ogTitle: "Daily Check-In",
    ogDescription: "A minimal daily check-in mini app.",
    ogImageUrl: `${ROOT_URL}/splash.png`,
  },
} as const;

