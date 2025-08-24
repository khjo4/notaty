"use client";

import { useEffect, useState } from "react";
import ShowDetails from "./ShowDetails";
import { notFound } from "next/navigation";

type Comment = { text: string; date: string };
type Post = {
  id: number;
  title: string;
  grade: string;
  region: string;
  author: string;
  description?: string;
  images?: string[];
  comments?: Comment[];
};

export default function ShowDetailsWrapper({ postId }: { postId: number }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("posts");
    if (raw) {
      const posts: Post[] = JSON.parse(raw);
      const found = posts.find((p) => p.id === postId) ?? null;
      setPost(found);
    }
    setLoaded(true);
  }, [postId]);

  if (!loaded) return null;

  if (!post) return notFound();

  return (
    <ShowDetails
      post={{
        id: post.id,
        title: post.title,
        description: post.description ?? "",
        grade: post.grade,
        region: post.region,
        author: post.author,
        images: post.images ?? [],
        comments: post.comments ?? [],
      }}
    />
  );
}
