import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostEntry } from "@/lib/content";

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function PostCard({ post }: { post: PostEntry }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-3xl bg-gray-100 p-6 ring-1 ring-transparent transition-colors ring-inset hover:bg-white hover:ring-gray-200 sm:p-7"
    >
      <p className="text-sm text-gray-600">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.tags[0] && (
          <>
            {" "}
            &middot; <span className="font-medium text-lime-700">{post.tags[0]}</span>
          </>
        )}
      </p>
      <h3 className="mt-3 text-lg leading-snug font-bold tracking-tight text-balance transition-colors group-hover:text-lime-700">
        {post.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-pretty text-gray-600">{post.description}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-black">
        Read article
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
