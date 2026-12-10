import { PricingPackage, FaqItem, FeatureCard, Testimonial, ContactSettings } from '../types';

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  businessName: 'Automatic Egg Cooker Nigeria',
  phone: '07013668167',
  whatsapp: '2347013668167',
  googleSheetsWebhookUrl: 'https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec',
};

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT - Abuja', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos',
  'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto',
  'Taraba', 'Yobe', 'Zamfara'
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'pack-1',
    title: '1 Egg Cooker',
    quantity: 1,
    originalPrice: 55000,
    offerPrice: 45000,
    savingAmount: 10000,
    perUnitText: '₦45,000 / unit',
    subtitle: 'Ideal for individuals, bachelors, or small dorms.',
    features: [
      '1x Automatic Electric Egg Cooker',
      '1x Measuring Cup with Water Levels',
      '1x Stainless Steel Egg Tray (6 Eggs)',
      '1 Year Manufacturer Warranty',
      'Free Express Delivery Nationwide',
      'Free Delivery · Pay On Delivery (No Risk)'
    ]
  },
  {
    id: 'pack-2',
    title: '2 Egg Cookers',
    quantity: 2,
    originalPrice: 110000,
    offerPrice: 85000,
    savingAmount: 25000,
    perUnitText: '₦42,500 / unit (Save ₦5,000 extra)',
    subtitle: 'Perfect for family or gifting to parents / friends.',
    isPopular: true,
    badge: 'MOST POPULAR',
    features: [
      '2x Automatic Electric Egg Cookers',
      '2x Measuring Cups with Water Levels',
      '2x Stainless Steel Trays (6 Eggs each)',
      '1 Year Manufacturer Warranty',
      'Priority VIP Express Delivery',
      'Free Delivery · Pay On Delivery Nationwide'
    ]
  },
  {
    id: 'pack-3',
    title: '3 Egg Cookers',
    quantity: 3,
    originalPrice: 170000,
    offerPrice: 125000,
    savingAmount: 45000,
    perUnitText: '₦41,667 / unit (Save ₦10,000 extra)',
    subtitle: 'Ideal for large families, offices & resellers.',
    isBestValue: true,
    badge: 'BEST VALUE',
    features: [
      '3x Automatic Electric Egg Cookers',
      '3x Measuring Cups with Water Levels',
      '3x Stainless Steel Trays (6 Eggs each)',
      '1 Year Manufacturer Warranty',
      'Ultra-Fast VIP Courier Delivery',
      'Free Delivery · Pay On Delivery Nationwide'
    ]
  }
];

export const ORDER_BUMP_DATA = {
  id: 'order-bump-1',
  title: '',
  price: 0,
  originalPrice: 0,
  savings: 0,
  description: '',
};

export const FEATURES_DATA: FeatureCard[] = [
  {
    title: 'One Touch Operation',
    benefit: 'No complicated settings. Just pour water, add eggs, press one button, and go!',
    iconName: 'Touchpad',
    badge: 'Simple'
  },
  {
    title: 'Cooks 6 Eggs at Once',
    benefit: 'Enough capacity to feed the whole family in one single 8-minute cycle.',
    iconName: 'Egg',
    badge: '6-Egg Capacity'
  },
  {
    title: 'Automatic Shut Off',
    benefit: 'No burnt eggs. No burnt pots. Automatically powers off when eggs are perfectly done.',
    iconName: 'PowerOff',
    badge: 'Safety First'
  },
  {
    title: '3-Mode Steam Cooking',
    benefit: 'Perfect soft, medium, or hard boiled texture every single time with zero guesswork.',
    iconName: 'Flame',
    badge: 'Precision'
  },
  {
    title: 'Saves Time & Energy',
    benefit: 'Prepare breakfast while dressing your children or answering morning emails.',
    iconName: 'Clock',
    badge: 'Effortless'
  },
  {
    title: 'Easy To Clean',
    benefit: 'Non-stick removable tray. No scrubbing black burnt aluminum pots ever again.',
    iconName: 'Sparkles',
    badge: 'Zero Mess'
  },
  {
    title: 'Compact & Portable',
    benefit: 'Fits easily on any kitchen counter, office desk, or hostel room shelf.',
    iconName: 'Box',
    badge: 'Saves Space'
  },
  {
    title: 'Food-Grade Safe Material',
    benefit: 'BPA-free high-temperature resistance and stainless steel heating plate.',
    iconName: 'ShieldCheck',
    badge: '100% Safe'
  }
];

export const AUDIENCES_DATA = [
  {
    title: 'Busy Mothers & Fathers',
    desc: 'Prepare healthy nutritious breakfasts for school kids in minutes without watching the stove.',
    icon: 'Users'
  },
  {
    title: 'Working Professionals',
    desc: 'Get high-protein breakfasts done while getting dressed for morning office commute.',
    icon: 'Briefcase'
  },
  {
    title: 'Students & Hostel Residents',
    desc: 'Compact, safe, low-power cooking solution perfect for university dorms and hostels.',
    icon: 'GraduationCap'
  },
  {
    title: 'Gym & Fitness Enthusiasts',
    desc: 'Easily prep 6 hard-boiled eggs for daily protein intake without kitchen hassle.',
    icon: 'Dumbbell'
  },
  {
    title: 'Meal Prep Lovers',
    desc: 'Boil eggs in batches for weekly salad, avocado toast, and protein snack preps.',
    icon: 'Calendar'
  },
  {
    title: 'Hotels, Hostels & Cafes',
    desc: 'Speed up breakfast service with reliable, uniform soft, medium, and hard boiled eggs.',
    icon: 'Hotel'
  }
];

export const WHY_PEOPLE_LOVE_IT_QUOTES = [
  {
    quote: "I no longer burn eggs or forget pots on the stove while preparing my children for school.",
    author: "Mrs. Blessing A.",
    location: "Lagos",
    role: "Mother of 3"
  },
  {
    quote: "I can prepare breakfast while dressing my kids and making morning tea. Total game changer!",
    author: "Engr. David K.",
    location: "Abuja",
    role: "Working Dad"
  },
  {
    quote: "I save gas! Electricity usage is so tiny compared to burning expensive cooking gas every morning.",
    author: "Chef Amina",
    location: "Kano",
    role: "Caterer"
  },
  {
    quote: "My mornings became peaceful. No noise, no smoke, no cracked leaky eggs in water.",
    author: "Dr. Florence",
    location: "Port Harcourt",
    role: "Medical Doctor"
  },
  {
    quote: "My children now eat healthy boiled eggs every morning before school without complaint!",
    author: "Mr. Chukwuma",
    location: "Enugu",
    role: "Parent"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How many eggs can this automatic cooker hold at once?',
    answer: 'It has a 6-egg capacity stainless steel tray, allowing you to cook anywhere from 1 to 6 eggs simultaneously in a single turn.'
  },
  {
    id: 'faq-2',
    question: 'How long does it take to cook eggs?',
    answer: 'Soft-boiled eggs take approximately 6 minutes, medium-boiled eggs take 8 minutes, and hard-boiled eggs take 10 to 12 minutes.'
  },
  {
    id: 'faq-3',
    question: 'Does it automatically switch off when eggs are done?',
    answer: 'Yes! It features smart dry-boil detection and automatic shut-off. Once the water completely evaporates to steam your desired firmness, it cuts power automatically with a gentle indicator notification.'
  },
  {
    id: 'faq-4',
    question: 'Can I choose between soft, medium, and hard boiled eggs?',
    answer: 'Absolutely! The included precision measuring cup has markings for soft, medium, and hard boil water levels. Simply fill water to your preferred line, pour it in, and press start.'
  },
  {
    id: 'faq-5',
    question: 'What is the power consumption? Will it work with my generator or inverter?',
    answer: 'It operates on 350W low power energy-efficient heating element, which consumes minimal electricity and runs smoothly on small generators and solar/inverter setups.'
  },
  {
    id: 'faq-6',
    question: 'Is there a warranty included with my purchase?',
    answer: 'Yes, every unit comes with a 1-Year Manufacturer Warranty covering replacement for any technical defect or malfunction.'
  },
  {
    id: 'faq-7',
    question: 'How fast is delivery across Nigeria?',
    answer: 'Orders within Lagos, Abuja, and Port Harcourt are delivered within 24 to 48 hours. Delivery to other states across Nigeria takes 2 to 4 business days.'
  },
  {
    id: 'faq-8',
    question: 'Can I pay on delivery?',
    answer: 'Yes! We offer 100% Free Delivery & Payment on Delivery nationwide. You inspect your package upon arrival before paying cash or transfer to the courier.'
  },
  {
    id: 'faq-9',
    question: 'How easy is it to clean?',
    answer: 'Extremely easy. The stainless steel tray and top clear lid detach instantly for quick rinsing under water. Non-stick base plate wipes clean in seconds with a damp cloth.'
  },
  {
    id: 'faq-10',
    question: 'What comes inside the package?',
    answer: 'Your package contains: 1x Automatic Electric Egg Cooker unit, 1x Stainless Steel 6-Egg Tray, 1x Transparent Heat-Resistant Lid, 1x Water Measuring Cup with Piercing Pin, and 1x User Manual & Warranty Card.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Mrs. Funke Oladipo',
    location: 'Ikeja, Lagos',
    avatar: 'FO',
    rating: 5,
    date: '2 days ago',
    comment: 'Honestly the best kitchen investment I made this year. Morning school preparation used to be chaotic with my 3 boys. Now I just pop 6 eggs into the cooker, click the button, and focus on dressing them up. Shells peel off so smoothly too!',
    verifiedPurchase: true,
    source: 'google'
  },
  {
    id: 'rev-2',
    author: 'Engr. Emeka Nwachukwu',
    location: 'Maitama, Abuja',
    avatar: 'EN',
    rating: 5,
    date: '3 days ago',
    comment: 'Delivered fast to Abuja in 24 hours. Tested it immediately with 6 eggs for hard boil. It turned off automatically exactly as advertised and eggs were cooked to perfection. No cracked shells in dirty water!',
    verifiedPurchase: true,
    source: 'facebook'
  },
  {
    id: 'rev-3',
    author: 'Dr. Fatima Bello',
    location: 'Gwalame, Kano',
    avatar: 'FB',
    rating: 5,
    date: '5 days ago',
    comment: 'Very compact and saves so much cooking gas. Power rating is low so my small solar inverter runs it smoothly. Highly recommended for every busy home!',
    verifiedPurchase: true,
    source: 'google'
  },
  {
    id: 'rev-4',
    author: 'Grace Akpan',
    location: 'GRA, Port Harcourt',
    avatar: 'GA',
    rating: 5,
    date: '1 week ago',
    comment: 'Bought 2 units (one for myself and one for my mom in Uyo). She called me crying tears of joy because she no longer burns pots on gas stove! Payment on delivery was super smooth.',
    verifiedPurchase: true,
    source: 'whatsapp'
  }
];
