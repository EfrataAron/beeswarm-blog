import designImg from '../assets/images/design.svg';
import dataVizImg from '../assets/images/sensors.svg';
import mlImg from '../assets/images/ml.svg';

const posts = [
  {
    id: 'system-design',
    title: 'System Design Phase',
    date: '2026-02-01',
    featuredImage: designImg,
    excerpt: 'Initial system architecture and requirements for BSADS.',
    content: `We began by outlining the system architecture for the Bee Swarming and Abscondment Detection System (BSADS). The design phase included:\n- Identifying key components (IoT sensors, cloud backend, mobile app)\n- Drafting data flow diagrams\n- Selecting appropriate technologies for each module\n\nThis phase set the foundation for the rest of the project.`
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization Dashboard',
    date: '2026-02-15',
    featuredImage: dataVizImg,
    excerpt: 'Building interactive dashboards to visualize hive sensor data in real time.',
    content: `We developed a data visualization dashboard to display real-time and historical hive data:\n- Temperature and humidity trends over time\n- Sound level frequency analysis\n- Anomaly detection highlights\n- Interactive charts for comparing hive conditions\n\nThe dashboard enables beekeepers and researchers to quickly interpret sensor data and identify potential swarming or abscondment events.`
  },
  {
    id: 'ml-training',
    title: 'Machine Learning Model Training',
    date: '2026-03-01',
    featuredImage: mlImg,
    excerpt: 'Training and evaluating models for swarming detection.',
    content: `Collected sensor data was used to train machine learning models to detect swarming and abscondment events. We experimented with:\n- Random Forest and SVM classifiers\n- Feature engineering from sensor data\n- Model evaluation and tuning\n\nInitial results are promising, with high accuracy on test data.`
  }
];

export default posts;
