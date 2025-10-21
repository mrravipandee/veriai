import type { Metadata } from "next";
import { Geist, Geist_Mono, Open_Sans } from "next/font/google";
import "./globals.css";

// Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// Enhanced SEO Metadata
export const metadata: Metadata = {
  title: "VeriAI - AI-Powered Resume Verification & Skill Assessment",
  description:
    "VeriAI automates hiring through AI-generated skills tests, resume verification, and instant candidate validation. Streamline recruiting with intelligent automation and GPT-powered test creation.",
  keywords: [
    // Core Product
    "VeriAI", "AI hiring", "AI recruitment tool", "AI resume screening", "intelligent hiring platform",
    "AI skill verification", "AI candidate test", "automated recruitment software", "AI HR assistant",
    "AI interview platform", "AI skill testing tool", "adaptive AI tests", "VeriAI dashboard",
    "candidate skill analyzer", "hiring automation AI", "smart verification system", "Gemini API integration",
    "AI test generation", "resume parsing engine", "verification portal",
    // Recruitment Keywords
    "talent verification", "digital skill validation", "automated resume filtering", "AI job assessment",
    "precision hiring", "candidate scoring AI", "smart recruitment platform", "AI hiring analytics",
    "data-driven recruitment", "fraud-proof verification", "candidate monitoring system",
    "AI employee validation", "skills match engine", "AI resume database", "transparent verification codes",
    "AI-driven pre-employment testing", "corporate hiring automation", "intelligent HR software",
    "AI-powered hiring assistant", "AI resume analysis system",
    // Tech Stack
    "Next.js recruitment app", "MERN AI app", "Next.js SEO", "Next.js 14", "React AI project",
    "Next.js TypeScript hiring app", "Next.js metadata config", "server-side SEO Next.js", "App Router Next.js",
    "Next.js optimization", "Next.js web app", "frontend SEO best practices", "Next.js schema markup",
    // Broader AI & HR Tech
    "AI automation tools", "employee skill testing", "AI-based HR tools", "digital HR solutions",
    "recruitment process optimization", "AI resumes checker", "machine learning recruitment",
    "AI-powered hiring validation", "AI job screening", "resume AI parser", "automated candidate verifier",
    "AI test builder", "AI skill ranking", "talent acquisition automation", "recruitment chatbot",
    "AI-driven workforce solutions", "resume integrity checker", "fraud detection in hiring",
    "online verification dashboard", "AI resume validator",
    // Expanded Target Terms (to reach 200)
    "human resource automation", "recruitment analytics", "job fit analysis", "AI onboarding tools",
    "job candidate ranking", "intelligent automation HR", "skills-based hiring", "predictive hiring AI",
    "talent validation", "ATS integration", "AI-driven career matching", "candidate performance AI",
    "AI verification portal", "AI matching API", "cloud recruitment system", "fast AI hiring",
    "virtual assessment center", "online recruitment assistant", "AI smart testing system",
    "employee skill gap analysis", "AI-driven job recommendation", "AI recruitment workflow",
    "AI-powered recruitment CRM", "VeriAI analytics dashboard", "verified resumes platform",
    "automated job matching", "AI personality scoring", "AI resume formatter", "HR testing software AI",
    "browser-based exam system", "AI cloud HR tool", "digital verification framework",
    "recruitment optimization engine", "AI talent sourcing", "enterprise AI recruitment solution",
    "secure candidate screening", "API-first hiring platform", "AI resume database management",
    "resume verification workflow", "AI skill predictor", "AI test evaluation system", "AI code analysis tool",
    "developer assessment AI", "remote skill testing", "candidate trust platform", "zero-fraud recruitment",
    "blockchain verification (optional tie-in)", "AI HR auditing tool", "AI-powered recruitment dashboard",
    "AI validation engine", "candidate report generator", "instant resume scanner", "ML hiring insights",
    "automated competency testing", "AI hiring validators", "hiring decision support AI",
    "resumé scoring system", "customized AI recruiter", "team skill audit AI", "resumé authenticity checker",
    "real-time verification portal", "candidate credibility AI", "AI-driven HR intelligence", "automated HR tasking",
    "AI applicant tracking", "recruitment workflow automation", "HR analytics platform", "hiring productivity AI",
    "enterprise AI HR integration", "smart talent acquisition platform", "AI-powered job verification",
    "online recruitment verification", "AI-assisted interview management", "AI test recommendations",
    "NLP-based resume analysis", "cloud AI testing", "AI-driven feedback system",
  ],

  authors: [{ name: "Ravi Pandey", url: "https://raviverse.dev" }],
  openGraph: {
    title: "VeriAI - AI Resume Verification & Candidate Skill Testing Platform",
    description:
      "Empower hiring with VeriAI — the AI-enabled platform for instant resume parsing, skill analysis, and verifiable test reports.",
    url: "https://veriaii.vercel.app",
    siteName: "VeriAI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://veriaii.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "VeriAI - AI Hiring Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@veriai_ai",
    creator: "@ravipandey",
    title: "VeriAI - Fast & Intelligent AI Resume Verification",
    description:
      "AI-powered resume verification, skills testing, and candidate credibility checks — all automated by VeriAI.",
    images: ["https://veriaii.vercel.app/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL("https://veriaii.vercel.app"),
  alternates: {
    canonical: "https://veriaii.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "AI recruitment and HR automation",
  other: {
    "theme-color": "#0F172A",
    "application-name": "VeriAI",
    "apple-mobile-web-app-title": "VeriAI",
    "apple-mobile-web-app-capable": "yes",
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#0F172A",
    "distribution": "global",
    "rating": "general",
    "revisit-after": "7 days",
    "copyright": "© 2025 VeriAI",
    "generator": "Next.js 14, TypeScript",
    "subject": "AI Resume Verification & Skill Testing Platform",
    "abstract": "AI-powered resume validation, test generation, and verification dashboard.",
  },
};

// Layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${openSans.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
