import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Blog } from "../types";

export const DEFAULT_BLOGS: Blog[] = [
  {
    id: "B-101",
    title: "Moving Indian Retail from Spreadsheets to Live Business Software",
    snippet: "How businesses use cloud software to replace spreadsheets with live, always up-to-date operations.",
    content: `Many growing businesses still run on paper registers and spreadsheets. Moving to cloud software keeps every team looking at the same, up-to-date information.\n\n## What good business software gives you\n1. **Live data:** Sales, stock and billing update as they happen.\n2. **Controlled access:** Each person sees and changes only what their role allows.\n3. **Works on any screen:** The same system on a phone, tablet or desktop.\n\nWith MultiSarv's services, organisations can upgrade older billing and reporting workflows step by step, without stopping day-to-day work.`,
    category: "Business Automation",
    keywords: ["Software", "Automation", "Cloud"],
    metaDescription: "Learn how Indian businesses move from spreadsheets to live cloud software.",
    date: "2026-06-08",
    readTime: "4 min read",
    published: true
  }
];

// Published blog posts from Firestore, falling back to the built-in sample post.
export function useBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>(DEFAULT_BLOGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(
      query(collection(db, "blogs"), where("published", "==", true)),
      (snapshot) => {
        const list: Blog[] = [];
        snapshot.forEach((d) => list.push({ id: d.id, ...d.data() } as Blog));
        const published = list
          .filter((b) => b.published !== false)
          .sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")));
        setBlogs(published.length > 0 ? published : DEFAULT_BLOGS);
        setLoading(false);
      },
      () => {
        setBlogs(DEFAULT_BLOGS);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { blogs, loading };
}
