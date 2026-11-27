import Link from "next/link";
import type { PostEntry } from "@/lib/content";

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function PostCard({ post }: { post: PostEntry }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-3xl bg-gray-100 p-6 transition-colors hover:bg-white hover:ring-1 hover:ring-gray-200 sm:p-7"
    >
      <p className="text-sm text-gray-500">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.tags[0] && (
          <>
            {" "}
            &middot; <span className="font-medium text-lime-700">{post.tags[0]}</span>
          </>
        )}
      </p>
      <h3 className="mt-3 text-lg leading-snug font-bold tracking-tight text-balance group-hover:text-lime-700">{post.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-pretty text-gray-600">{post.description}</p>
      <span className="mt-5 text-sm font-medium text-black">Read article &rarr;</span>
    </Link>
  );
}
