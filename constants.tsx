
import React from 'react';
import { Truck, Plane, Package, Box, Warehouse, Globe, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';
import { ServiceItem } from './types';

export const COMPANY_NAME = "Delivery Republic 1";
export const PHONE_NUMBER = "09021940021";
export const WHATSAPP_LINK = `https://wa.me/2349021940021`;
export const INSTAGRAM_HANDLE = "@deliveryrepublic1";
export const TIKTOK_HANDLE = "@deliveryrepublic1";

export const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=2400',
    title: 'Global Air Cargo',
  },
  {
    url: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=2400',
    title: 'Nationwide Logistics',
  },
  {
    url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2400',
    title: 'Smart Warehousing',
  },
  {
    url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaad55?auto=format&fit=crop&q=80&w=2400',
    title: 'International Express',
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'lagos-delivery',
    title: 'Door-to-Door Lagos Delivery',
    description: 'Swift and efficient pickup and delivery services within Lagos metropolis. We navigate the traffic so you don\'t have to.',
    icon: <Truck className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'interstate',
    title: 'Interstate Delivery (Nationwide)',
    description: 'Connecting cities across Nigeria. Our robust nationwide network handles long-haul deliveries with precision tracking and security.',
    icon: <Globe className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1501700489910-fb31c3c13328?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'airfreight',
    title: 'Airfreight Cargo Services',
    description: 'Speedy international and domestic air cargo solutions for time-sensitive shipments. We handle customs and logistics for you.',
    icon: <Plane className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'dhl-express',
    title: 'DHL Express Delivery',
    description: 'Official partner-led DHL services for global shipping. Reach any corner of the world with the industry leader in international logistics.',
    icon: <Package className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaad55?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'foodstuffs',
    title: 'Foodstuffs Shipping',
    description: 'Specialized handling for perishable and non-perishable foodstuffs. We ensure your food items are packaged and transported under optimal conditions.',
    icon: <Box className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1581092921461-7d6550835f35?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'warehousing',
    title: 'Warehousing Services',
    description: 'Secure, temperature-controlled, and organized storage solutions for your business inventory. Inventory management made simple.',
    icon: <Warehouse className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200'
  }
];

export const CORE_VALUES = [
  {
    title: "Reliability",
    description: "Consistent and dependable service that businesses and individuals trust for their most sensitive deliveries.",
    icon: <ShieldCheck className="w-6 h-6 text-blue-600" />
  },
  {
    title: "Speed",
    description: "Our proprietary routing algorithms ensure your packages take the fastest possible path to destination.",
    icon: <Zap className="w-6 h-6 text-red-600" />
  },
  {
    title: "Customer Focused",
    description: "Real-time updates and dedicated account managers for corporate clients to ensure peace of mind.",
    icon: <HeartHandshake className="w-6 h-6 text-blue-600" />
  }
];
