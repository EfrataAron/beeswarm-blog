import aliceImg from '../assets/images/alice.svg';
import brianImg from '../assets/images/brian.svg';
import carlaImg from '../assets/images/carla.svg';
import davidImg from '../assets/images/david.svg';

const team = [
  {
    id: 1,
    name: 'Nankya Shadia',
    role: 'Machine Learning Lead',
    contributions: [
      'Developed ML models for event detection',
      'Data preprocessing and feature engineering',
      'Model evaluation and tuning'
    ],
    image: aliceImg
  },
  {
    id: 2,
    name: 'Ahaabwe Derrick',
    role: 'IoT Integration Specialist',
    contributions: [
      'Integrated sensors with microcontroller',
      'Developed data collection firmware',
      'Hardware troubleshooting'
    ],
    image: brianImg
  },
  {
    id: 3,
    name: 'Abinsinguza Lasse',
    role: 'Mobile App Developer',
    contributions: [
      'Built mobile monitoring app',
      'Implemented real-time notifications',
      'UI/UX design for app'
    ],
    image: carlaImg
  },
  {
    id: 4,
    name: 'Efrata Aron',
    role: 'Cloud Backend Engineer',
    contributions: [
      'Set up cloud data pipeline',
      'API development',
      'Database management'
    ],
    image: davidImg
  }
];

export default team;
