import React from 'react';
import type { Metadata } from 'next';
import ShowcaseContent from './ShowcaseContent';

export const metadata: Metadata = {
  title: 'AAA Game Showcase Gallery',
  description: 'Discover AAA titles, sci-fi space shooters, and cyberpunk open-world games built with Cryvex Studio Engine.',
};

export default function ShowcasePage() {
  return <ShowcaseContent />;
}
