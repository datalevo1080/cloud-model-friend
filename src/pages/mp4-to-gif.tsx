import { lazyRouteComponent } from "@tanstack/react-router";
import { videoPageOptions } from "./video-page-options";

export const Page = lazyRouteComponent(() => import("./mp4-to-gif.view"));
export const options = videoPageOptions("/mp4-to-gif", Page);
