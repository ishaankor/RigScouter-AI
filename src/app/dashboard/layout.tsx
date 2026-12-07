import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rigscouter.ishaankoradia.com';

export const metadata: Metadata = {
  title: 'Hardware Watchlist & Live Price Intelligence Workspace',
  description:
    'Real-time PC hardware watchlist and autonomous multi-retailer price comparison workspace monitoring Amazon, eBay, Best Buy, and Micro Center with algorithmic 0-100 deal scores and automated morning briefings.',
  alternates: {
    canonical: `${siteUrl}/dashboard`,
  },
  openGraph: {
    title: 'RigScouter AI Workspace | Live Hardware Watchlist & Deal Intelligence',
    description:
      'Track custom PC components across Amazon and eBay with real-time stock verification, historical 24h/7d/30d price deltas, and instant Discord and Email target alerts.',
    url: `${siteUrl}/dashboard`,
    siteName: 'RigScouter AI',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RigScouter AI Workspace | Live Hardware Watchlist & Deal Intelligence',
    description:
      'Autonomous multi-retailer PC component price tracking, 0-100 deal scoring, and automated daily briefings.',
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
