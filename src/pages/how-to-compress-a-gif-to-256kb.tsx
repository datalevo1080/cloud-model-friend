import { lazyRouteComponent } from "@tanstack/react-router";
import { blogPostHead, getPost } from "@/lib/blog-posts";

export const Page = lazyRouteComponent(() => import("./how-to-compress-a-gif-to-256kb.view"));

const post = getPost("/blog/how-to-compress-a-gif-to-256kb");
export const PUBLISHED = post.published;

export const options = {
  head: () => blogPostHead(post),
  component: Page,
};
