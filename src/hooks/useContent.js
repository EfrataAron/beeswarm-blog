import { useState, useEffect } from "react";
import {
  getAbout,
  getGallery,
  getPostById,
  getPosts,
  getTeam,
} from "../lib/localContent";

export function usePosts() {
  const [posts, setPosts] = useState(() => getPosts());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPosts(getPosts());
    setLoading(false);
  }, []);

  return { posts, loading };
}

export function usePost(id) {
  const [post, setPost] = useState(() => getPostById(id));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPost(getPostById(id));
    setLoading(false);
  }, [id]);

  return { post, loading };
}

export function useAbout() {
  const [about, setAbout] = useState(() => getAbout());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAbout(getAbout());
    setLoading(false);
  }, []);

  return { about, loading };
}

export function useTeam() {
  const [team, setTeam] = useState(() => getTeam());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTeam(getTeam());
    setLoading(false);
  }, []);

  return { team, loading };
}

export function useGallery() {
  const [images, setImages] = useState(() => getGallery());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setImages(getGallery());
    setLoading(false);
  }, []);

  return { images, loading };
}
