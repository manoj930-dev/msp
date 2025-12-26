
import React from 'react';
import { 
  Code2, 
  Smartphone, 
  Globe, 
  Cpu, 
  Database, 
  Cloud, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';
import { Service, Project, NavItem, BlogPost } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  // { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Bespoke, high-performance websites built with modern technologies.',
    icon: 'Globe',
    longDescription: 'We specialize in creating responsive, SEO-optimized, and lightning-fast websites. From corporate landing pages to complex e-commerce platforms, we ensure your digital presence is robust and scalable.'
  },
  {
    id: 'app-dev',
    title: 'Custom App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    icon: 'Smartphone',
    longDescription: 'Our mobile solutions are user-centric and designed to provide seamless experiences. We leverage React Native and Flutter to deliver high-quality apps that run smoothly across all devices.'
  },
  {
    id: 'software-services',
    title: 'Software Services',
    description: 'End-to-end software maintenance, testing, and system integration.',
    icon: 'Code2',
    longDescription: 'Managing software lifecycles is our forte. We provide comprehensive testing, cloud integration, and continuous maintenance to keep your systems running at peak performance.'
  },
  {
    id: 'custom-solutions',
    title: 'Custom Solutions',
    description: 'Tailored software architecture designed to solve specific business problems.',
    icon: 'Cpu',
    longDescription: 'Every business is unique. We build custom dashboards, automation tools, and legacy system modernization strategies specifically tailored to your operational needs.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FinTech Dashboard',
    category: 'Web',
    description: 'A comprehensive real-time financial monitoring system for enterprise clients.',
    imageUrl: 'https://img.freepik.com/free-vector/user-panel-template-infographic-dashboard_23-2148378206.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    id: '2',
    title: 'EcoTrack Mobile',
    category: 'App',
    description: 'Sustainability tracking app with community features and carbon footprint calculator.',
    imageUrl: 'https://s3-alpha.figma.com/hub/file/5163971272/76637615-0acf-4f60-889d-32611c283d51-cover.png'
  },
  {
    id: '3',
    title: 'Logistics AI',
    category: 'Software',
    description: 'Custom AI-driven route optimization software for a national delivery fleet.',
    imageUrl: 'https://www.engagely.ai/wp-content/uploads/2022/10/logitics-Automation-Cloud.gif'
  },
  {
    id: '4',
    title: 'E-Commerce Engine',
    category: 'Web',
    description: 'Custom-built modular e-commerce platform with headless CMS integration.',
    imageUrl: 'https://web.udyogmart.com/wp-content/uploads/2020/11/ezgif.com-video-to-gif.gif'
  },
  {
    id: '5',
    title: 'HealthCare Connect',
    category: 'Custom',
    description: 'Secure patient management and appointment booking system for medical clinics.',
    imageUrl: 'https://prognocis.com/wp-content/uploads/2021/10/connected-healthcare.png'
  }
];



export const BRAND = {
  name: 'MSP IT Solutions',
  owner: 'Manoj',
  tagline: 'Precision Engineering for Digital Excellence',
  email: 'monuyadav4772@gmail.com',
  phone: '+91 9306487930',
  address: 'chomu jaipur rajasthan',
  social: {
    linkedin: 'https://www.linkedin.com/in/manoj-yadav-311b742a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    twitter: '#',
    github: '#'
  }
};
