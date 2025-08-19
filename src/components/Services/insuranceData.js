import {
  HeartIcon,
  ShieldExclamationIcon,
  GlobeAltIcon,
  BuildingOffice2Icon,
} from '@heroicons/react/24/solid';

const insuranceItems = [
  {
    title: 'Health',
    icon: <HeartIcon className="h-6 w-6 text-white" />,
    color: 'bg-blue-500',
    description: 'Comprehensive coverage for medical emergencies, hospitalizations, and wellness.',
  },
  {
    title: 'Accident',
    icon: <ShieldExclamationIcon className="h-6 w-6 text-white" />,
    color: 'bg-red-500',
    description: 'Protection against accidental injuries, disabilities, or unfortunate fatalities.',
  },
  {
    title: 'Travel',
    icon: <GlobeAltIcon className="h-6 w-6 text-white" />,
    color: 'bg-emerald-500',
    description: 'Peace of mind during your domestic and international journeys.',
  },
  {
    title: 'Corporate',
    icon: <BuildingOffice2Icon className="h-6 w-6 text-white" />,
    color: 'bg-purple-500',
    description: 'Tailored group solutions for enterprises to protect teams and improve benefits.',
  },
];

export default insuranceItems;
