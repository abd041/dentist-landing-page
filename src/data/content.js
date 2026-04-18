import {
  Stethoscope,
  Activity,
  Smile,
  ShieldAlert,
  Sparkles,
  Coffee,
  CheckCircle2,
} from 'lucide-react';

export const services = [
  {
    id: 1,
    title: 'Teeth Cleaning',
    description: 'Comprehensive cleaning and exam for a healthy, bright smile.',
    icon: Smile,
  },
  {
    id: 2,
    title: 'Dental Implants',
    description: 'Permanent, natural-looking replacement for missing teeth.',
    icon: ShieldAlert,
  },
  {
    id: 3,
    title: 'Invisalign',
    description: 'Clear aligners to discreetly straighten your teeth.',
    icon: Sparkles,
  },
  {
    id: 4,
    title: 'Emergency Care',
    description: 'Same-day appointments for severe dental pain or injury.',
    icon: Activity,
  },
  {
    id: 5,
    title: 'Veneers',
    description: 'Custom porcelain veneers for a flawless smile transformation.',
    icon: Smile,
  },
  {
    id: 6,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for instant results.',
    icon: Coffee,
  },
];

export const benefits = [
  'Friendly, Welcoming Staff',
  'State-of-the-Art Technology',
  'Flexible Scheduling Options',
  'Comfortable, Relaxing Environment',
  'Affordable Payment Plans',
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    text: 'The best dental experience I have ever had. The staff is incredibly friendly and the clinic is spotless. Highly recommend!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    id: 2,
    name: 'Michael Chen',
    text: 'I was always nervous about the dentist until I came here. They made me feel completely at ease. My Invisalign journey was seamless.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
  },
  {
    id: 3,
    name: 'Emily Davis',
    text: 'Got my teeth whitened here and the results are amazing. The entire team is professional and caring. 10/10.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
  },
];

export const faqs = [
  {
    question: 'Do you accept walk-ins?',
    answer: 'We highly recommend scheduling an appointment to minimize wait times, but we do accommodate dental emergencies as quickly as possible.',
  },
  {
    question: 'Do you take insurance?',
    answer: 'Yes! We accept most major PPO insurance plans. Please contact our office with your insurance details and we will happily verify your coverage.',
  },
  {
    question: 'Are emergency appointments available?',
    answer: 'Absolutely. We reserve time in our daily schedule to handle emergency cases like severe toothaches or knocked-out teeth. Call us immediately.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'We understand dental care is an investment. We offer flexible in-house financing and partner with CareCredit to provide interest-free payment options.',
  },
];

export const insuranceProviders = [
  'Delta Dental',
  'Cigna',
  'Aetna',
  'MetLife',
  'BlueCross BlueShield',
  'UnitedHealthcare',
];
