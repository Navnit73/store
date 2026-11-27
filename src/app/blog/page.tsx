import { PageShell } from "@/components/page-shell";
import { PageBody, PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/post-card";
import { brand } from "@/config/brand";
import { getPosts } from "@/lib/content";
import { pageGraph, pageMetadata } from "@/lib/seo";

const path = "/blog";
const title = "Blog";
const description = `How-to guides for Mac storage and Finder: free up space, change folder icons and colours, and get more from every ${brand.name} app.`;

export const metadata = pageMetadata({ title: `${brand.name} Blog: Mac Tips and Release Notes`, description, path });

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <PageShell graph={pageGraph({ path, name: title, description, type: "Blog" })}>
      <PageHero
        current={title}
        eyebrow={`${posts.length} ${posts.length === 1 ? "article" : "articles"}`}
        title={
          <>
            Mac guides for <span className="text-lime-700">storage and Finder.</span>
          </>
        }
        intro={description}
      />
      <PageBody>
        <h2 className="sr-only">All articles</h2>
        {posts.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No posts yet.</p>
        )}
      </PageBody>
    </PageShell>
  );
}
