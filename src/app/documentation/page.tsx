import React from 'react';
import type { Metadata } from 'next';
import DocContent from './DocContent';

export const metadata: Metadata = {
  title: 'Developer Documentation & C++ SDK Reference',
  description: 'Official API documentation, engine architecture guides, quickstart tutorials, and C++ SDK samples for Cryvex Studio.',
};

export default function DocumentationPage() {
  return <DocContent />;
}
