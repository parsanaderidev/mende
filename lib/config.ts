export const SITE_CONFIG = {
  name: "Mende",
  title: "Mende — Interactive Periodic Table",
  description:
    "A minimal, interactive periodic table of all 118 chemical elements with search, family filtering, and detailed atomic properties.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mende-peach.vercel.app",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/parsanaderidev/mende",
  author: {
    name: "Parsa Naderi",
    url: "https://parsanaderi-dev.vercel.app",
    avatar: "/images/parsa-naderi.jpg",
  },
} as const;
