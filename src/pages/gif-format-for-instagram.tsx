import { lazyRouteComponent } from "@tanstack/react-router";
import { blogPostHead, getPost } from "@/lib/blog-posts";

export const Page = lazyRouteComponent(() => import("./gif-format-for-instagram.view"));

const post = getPost("/blog/gif-format-for-instagram");
export const PUBLISHED = post.published;

export const options = {
  head: () => blogPostHead(post),
  component: Page,
};
