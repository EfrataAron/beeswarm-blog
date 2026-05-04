import localPosts from '../data/posts';
import localTeam from '../data/team';
import localGallery from '../data/galleryImages';

export const defaultAbout = {
  problem_statement: 'Bee colonies are at risk due to swarming and abscondment, leading to significant losses for beekeepers and negative impacts on agriculture and biodiversity. Early detection and intervention are crucial for sustainable beekeeping.',
  project_solution: 'The Bee Swarming and Abscondment Detection System (BSADS) leverages IoT sensors, machine learning, and cloud data processing to monitor hive conditions and alert beekeepers to potential swarming or abscondment events in real time.',
  technologies: ['IoT sensors for hive monitoring', 'Machine learning for event detection', 'Cloud data processing and analytics', 'Mobile application for real-time alerts'],
  goals: ['Reduce bee colony loss', 'Enable data-driven beekeeping', 'Support agricultural research', 'Promote environmental sustainability'],
  description: 'The system collects data from hive sensors, processes it in the cloud, and uses machine learning models to detect abnormal patterns. Alerts are sent to beekeepers via a mobile app, enabling timely intervention.',
};

const storageKeys = {
  posts: 'bsads.posts',
  about: 'bsads.about',
  team: 'bsads.team',
};

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;

  try {
    const rawValue = window.localStorage.getItem(key);
    if (!rawValue) return fallback;
    return JSON.parse(rawValue);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function generatePostId(title) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60) || `post-${Date.now()}`
  );
}

export function getPosts() {
  return readStorage(storageKeys.posts, localPosts);
}

export function savePosts(posts) {
  writeStorage(storageKeys.posts, posts);
}

export function getPostById(id) {
  return getPosts().find(post => post.id === id) || null;
}

export function getAbout() {
  return readStorage(storageKeys.about, defaultAbout);
}

export function saveAbout(about) {
  writeStorage(storageKeys.about, about);
}

export function getTeam() {
  return readStorage(storageKeys.team, localTeam);
}

export function saveTeam(team) {
  writeStorage(storageKeys.team, team);
}

export function getGallery() {
  return localGallery;
}