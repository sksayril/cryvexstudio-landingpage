import React from 'react';
import type { Metadata } from 'next';
import PricingContent from './PricingContent';

export const metadata: Metadata = {
  title: 'Engine Pricing & License Plans',
  description: 'Flexible licensing for game developers: Free Community Edition (0% royalty up to $250k), Pro Studio ($49/mo), and Enterprise custom source code access.',
};

export default function PricingPage() {
  return <PricingContent />;
}
