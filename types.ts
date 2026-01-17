// Fix: Added missing React import to resolve 'Cannot find namespace React' error
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'TikTok' | 'WhatsApp' | 'Phone';
  label: string;
  url: string;
}