import aliceImg from "../assets/images/alice.svg";
import brianImg from "../assets/images/brian.svg";
import carlaImg from "../assets/images/carla.svg";
import davidImg from "../assets/images/david.svg";

const team = [
  {
    id: 1,
    name: "Nankya Shadia",
    role: "Web Admin Frontend",
    contributions: [
      "Built the frontend for the web admin panel",
      "Worked on the user interface and page interactions",
      "Handled layout and content presentation for the admin area",
    ],
    image: aliceImg,
  },
  {
    id: 2,
    name: "Ahaabwe Derrick",
    role: "Machine Learning and Mobile App Support",
    contributions: [
      "Worked on the ML model for event detection",
      "Made changes to the mobile app",
      "Supported model improvements and testing",
    ],
    image: brianImg,
  },
  {
    id: 3,
    name: "Abinsinguza Lasse",
    role: "Web Admin Backend",
    contributions: [
      "Worked on the backend of the web admin panel",
      "Handled data handling and server-side logic",
      "Supported admin panel functionality",
    ],
    image: carlaImg,
  },
  {
    id: 4,
    name: "Efrata Aron",
    role: "Mobile App and Model Training Support",
    contributions: [
      "Built the mobile app and made related changes",
      "Worked on model training improvements",
      "Supported testing and refinement of the ML workflow",
    ],
    image: davidImg,
  },
];

export default team;
