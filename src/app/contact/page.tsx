import React from 'react';
import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact Engineering & Devkit Support',
  description: 'Get in touch with the Cryvex Studio engine team for console devkits, custom enterprise licenses, and technical support.',
};

export default function ContactPage() {
  return <ContactContent />;
}
