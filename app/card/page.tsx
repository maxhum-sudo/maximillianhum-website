import type { Metadata } from 'next';
import BusinessCard from '@/components/BusinessCard';

export const metadata: Metadata = {
  title: 'Maximillian Hum',
  description: 'Maximillian Hum. LinkedIn, Instagram, apps, and what he is reading and listening to.',
  openGraph: {
    title: 'Maximillian Hum',
    description: 'Maximillian Hum. LinkedIn, Instagram, apps, and what he is reading and listening to.',
    images: ['/card/portrait.jpg'],
  },
};

export default function CardPage() {
  return <BusinessCard />;
}
