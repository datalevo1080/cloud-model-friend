import { lazyRouteComponent } from "@tanstack/react-router";
import { blogPostHead, getPost } from "@/lib/blog-posts";

export const Page = lazyRouteComponent(
  () => import("./how-many-gifs-can-you-have-on-discord.view"),
);

const post = getPost("/blog/how-many-gifs-can-you-have-on-discord");
export const PUBLISHED = post.published;

export const options = {
  head: () => blogPostHead(post),
  component: Page,
};
