import { lazyRouteComponent } from "@tanstack/react-router";
import { blogPostHead, getPost } from "@/lib/blog-posts";

export const Page = lazyRouteComponent(() => import("./what-does-gif-stand-for.view"));

const post = getPost("/blog/what-does-gif-stand-for");
export const PUBLISHED = post.published;

export const options = {
  head: () => blogPostHead(post),
  component: Page,
};
