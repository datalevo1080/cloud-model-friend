import { lazyRouteComponent } from "@tanstack/react-router";
import { blogPostHead, getPost } from "@/lib/blog-posts";

export const Page = lazyRouteComponent(() => import("./how-to-make-a-gif-on-discord.view"));

const post = getPost("/blog/how-to-make-a-gif-on-discord");
export const PUBLISHED = post.published;

export const options = {
  head: () => blogPostHead(post),
  component: Page,
};
