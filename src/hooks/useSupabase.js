import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

// Local fallback data imports
import localPosts from '../data/posts';
import localTeam from '../data/team';
import localGallery from '../data/galleryImages';

const defaultAbout = {
  problem_statement: 'Bee colonies are at risk due to swarming and abscondment, leading to significant losses for beekeepers and negative impacts on agriculture and biodiversity. Early detection and intervention are crucial for sustainable beekeeping.',
  project_solution: 'The Bee Swarming and Abscondment Detection System (BSADS) leverages IoT sensors, machine learning, and cloud data processing to monitor hive conditions and alert beekeepers to potential swarming or abscondment events in real time.',
  technologies: ['IoT sensors for hive monitoring', 'Machine learning for event detection', 'Cloud data processing and analytics', 'Mobile application for real-time alerts'],
  goals: ['Reduce bee colony loss', 'Enable data-driven beekeeping', 'Support agricultural research', 'Promote environmental sustainability'],
  description: 'The system collects data from hive sensors, processes it in the cloud, and uses machine learning models to detect abnormal patterns. Alerts are sent to beekeepers via a mobile app, enabling timely intervention.',
};

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setPosts(localPosts);
      setLoading(false);
      return;
    }
    supabase
      .from('posts')
      .select('*')
      .order('date', { ascending: false })
      .then(({ data, error }) => {
        setPosts(!error && data?.length ? data : localPosts);
        setLoading(false);
      });
  }, []);

  return { posts, loading };
}

export function usePost(id) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setPost(localPosts.find(p => p.id === id) || null);
      setLoading(false);
      return;
    }
    supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        setPost(!error && data ? data : localPosts.find(p => p.id === id) || null);
        setLoading(false);
      });
  }, [id]);

  return { post, loading };
}

export function useAbout() {
  const [about, setAbout] = useState(defaultAbout);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase
      .from('about_content')
      .select('*')
      .eq('id', 1)
      .single()
      .then(({ data, error }) => {
        if (!error && data) setAbout(data);
        setLoading(false);
      });
  }, []);

  return { about, loading };
}

export function useTeam() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setTeam(localTeam);
      setLoading(false);
      return;
    }
    supabase
      .from('team')
      .select('*')
      .order('id')
      .then(({ data, error }) => {
        setTeam(!error && data?.length ? data : localTeam);
        setLoading(false);
      });
  }, []);

  return { team, loading };
}

export function useGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setImages(localGallery);
      setLoading(false);
      return;
    }
    supabase
      .from('gallery')
      .select('*')
      .order('id')
      .then(({ data, error }) => {
        setImages(!error && data?.length ? data : localGallery);
        setLoading(false);
      });
  }, []);

  return { images, loading };
}
