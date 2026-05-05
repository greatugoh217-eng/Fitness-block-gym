/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Heart, Users, Zap, Apple, Trophy, Clock, MapPin, Phone } from 'lucide-react';

export const GYM_DETAILS = {
  name: "Fitness Block",
  location: "Deeper Life Camp Ground, opposite Graceland Hostel, Akure 340110, Ondo, Nigeria",
  phone: "07038590046",
  whatsappUrl: "https://wa.me/2347038590046?text=I%20would%20like%20to%20get%20a%20gym%20membership%20today",
  hours: [
    { day: "Monday", hours: "08:00–22:00" },
    { day: "Tuesday", hours: "08:00–22:00" },
    { day: "Wednesday", hours: "08:00–22:00" },
    { day: "Thursday", hours: "08:00–22:00" },
    { day: "Friday", hours: "08:00–22:00" },
    { day: "Saturday", hours: "08:00–22:00" },
    { day: "Sunday", hours: "14:00–21:00" },
  ]
};

export const SERVICES = [
  {
    title: "Weight Training",
    description: "Modern equipment and expert guidance for progressive muscle building.",
    icon: <Dumbbell className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Cardio Training",
    description: "High-performance treadmills and bikes to boost your heart health.",
    icon: <Zap className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Personal Training",
    description: "1-on-1 sessions tailored to your specific fitness level and goals.",
    icon: <Users className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Weight Loss",
    description: "Results-driven programs focused on sustainable fat loss and toning.",
    icon: <Heart className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1526506118085-60ce8bd14a8c?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Group Classes",
    description: "Join motivating group sessions including HIIT and functional training.",
    icon: <Trophy className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Nutrition Guidance",
    description: "Expert dietary advice to complement your workout routine.",
    icon: <Apple className="w-8 h-8 text-primary" />,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop"
  }
];

export const MEMBERSHIP_PLANS = [
  {
    name: "Daily Pass",
    price: "1,500",
    period: "Day",
    features: ["Access to all equipment", "Locker access", "One-time entry"],
    popular: false
  },
  {
    name: "Monthly",
    price: "20,000",
    period: "Month",
    features: ["Unlimited access", "Full gym facilities", "Basic fitness assessment", "Locker priority"],
    popular: true
  },
  {
    name: "Weekly",
    price: "7,000",
    period: "Week",
    features: ["7 days full access", "Equipment guidance", "Standard amenities"],
    popular: false
  },
  {
    name: "Premium",
    price: "35,000",
    period: "Month",
    features: ["Personal trainer sessions", "Diet plan included", "Progress tracking", "All Monthly perks"],
    popular: false
  }
];

export const TRAINERS = [
  {
    name: "Coach David",
    role: "Certified Coach",
    specialty: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Coach Sarah",
    role: "Fat Loss Specialist",
    specialty: "Weight Loss & Toning",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Coach Emeka",
    role: "Strength Coach",
    specialty: "Bodybuilding",
    image: "https://images.unsplash.com/photo-1620333600645-56272336336e?q=80&w=800&auto=format&fit=crop"
  }
];

export const REVIEWS = [
  { name: "Daniel A.", comment: "Best gym in Akure. Clean equipment and motivating environment.", rating: 5 },
  { name: "Ruth O.", comment: "Affordable membership and great trainers.", rating: 5 },
  { name: "Emmanuel T.", comment: "Perfect place for muscle gain and fitness goals.", rating: 5 },
  { name: "Deborah K.", comment: "Love the atmosphere and discipline here.", rating: 5 },
  { name: "Victor M.", comment: "Good location and very friendly staff.", rating: 5 }
];

export const FAQS = [
  {
    question: "Is there parking available?",
    answer: "Yes, we have secure parking spaces for our members within the camp ground premises."
  },
  {
    question: "Do you offer student discounts?",
    answer: "Our prices are already optimized for students, but we occasionally have promotional offers targeted at students in Akure."
  },
  {
    question: "What should I bring for my first session?",
    answer: "Please bring comfortable workout attire, clean indoor sports shoes, a water bottle, and a towel."
  },
  {
    question: "Are there lockers available?",
    answer: "Yes, we provide lockers for all members. You may need to bring your own padlock for added security."
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef03a7401f?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1574673130243-9972cb9c5950?q=80&w=800&auto=format&fit=crop"
];
