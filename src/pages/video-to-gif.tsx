import { lazyRouteComponent } from "@tanstack/react-router";
import { videoPageOptions } from "./video-page-options";

export const Page = lazyRouteComponent(() => import("./video-to-gif.view"));
export const options = videoPageOptions("/video-to-gif", Page);
