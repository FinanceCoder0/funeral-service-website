export interface Service {
  id: number;
  name: string;
  price: number;
  description: string;
  details: string;
  features: string[];
  image?: string;
}

export const SERVICES: Service[] = [
  {
    id: 1,
    name: 'Full Funeral Service',
    price: 200000,
    description: 'Complete funeral arrangements with all traditional services included',
    details:
      'Our full funeral service includes ritual preparation, funeral ceremony, graveside service, and all arrangements. Professional staff will handle every aspect of the funeral process with utmost care and respect according to Islamic traditions.',
    features: [
      'Ritual preparation and washing',
      'Funeral ceremony',
      'Graveside service',
      'Transportation',
      'Kafan (Islamic shroud)',
      'Documentation and permits',
    ],
  },
  {
    id: 2,
    name: 'Direct Cremation',
    price: 20000,
    description: 'Simple and economical cremation service',
    details:
      'Direct cremation is a straightforward option that provides cremation without ceremony or viewing. A cost-effective choice for families seeking a simple service.',
    features: [
      'Cremation service',
      'Temporary container',
      'Ashes return in container',
      'Documentation and permits',
      'Professional handling',
    ],
  },
  {
    id: 3,
    name: 'Shroud (Kafan)',
    price: 2500,
    description: 'Traditional Islamic shroud for funeral preparations',
    details:
      'Traditional Islamic shroud (Kafan) for funeral preparations. High-quality fabric ensuring dignity and respect in accordance with Islamic traditions.',
    features: [
      'Premium quality fabric',
      'Properly cut and prepared',
      'Meets Islamic standards',
      'Professional preparation',
    ],
    image: '/images/shroud.jpeg',
  },
  {
    id: 4,
    name: 'Grave Preparation (Scrap)',
    price: 24000,
    description: 'Professional grave preparation and setup',
    details:
      'Complete grave preparation service including digging, arrangement, and all necessary setup to ensure proper and respectful burial according to Islamic practices.',
    features: [
      'Professional grave digging',
      'Proper alignment',
      'Ground preparation',
      'Setup and arrangement',
    ],
  },
  {
    id: 5,
    name: 'Daily Watering Service',
    price: 1500,
    description: 'Monthly grave watering and maintenance service',
    details:
      'Ongoing grave care service that includes regular watering and maintenance of the grave. Service is provided monthly to maintain the gravesite respectfully.',
    features: [
      'Monthly watering',
      'Grave maintenance',
      'Respectful care',
      'Professional service',
      'Year-round availability',
    ],
  },
  {
    id: 6,
    name: 'Transportation Service',
    price: 15000,
    description: 'Professional transportation of the deceased (within 50 km: PKR 15,000 | 100+ km: PKR 25,000)',
    details:
      'Professional transportation service for the deceased to and from the funeral venue, cemetery, or any other required location. We offer two pricing tiers based on distance: PKR 15,000 for transport within 50 km, and PKR 25,000 for distances of 100 km or more. Handled with utmost respect and care.',
    features: [
      'Professional vehicle',
      'Respectful handling',
      'Timely delivery',
      'Professional drivers',
      'Documentation support',
      'Distance-based pricing available',
    ],
    image: '/images/transportation.jpeg',
  },
];

export const BUSINESS_INFO = {
  name: 'Serenity Funeral Home',
  ownerName: 'Hassan Mehdi',
  phone: '03162376273',
  easypaisa: '03162376273',
  email: 'syedhasan.s3234@gmail.com',
  hours: {
    weekday: '9:00 AM - 5:00 PM',
    saturday: '10:00 AM - 3:00 PM',
    sunday: 'By Appointment',
  },
  emergency: '24/7 Available',
};
