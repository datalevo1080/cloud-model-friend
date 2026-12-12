import { VideoToolPage } from "@/components/video-tool-page";
import { VIDEO_PAGES } from "@/lib/video-pages";

export function Page() {
  return <VideoToolPage page={VIDEO_PAGES["/video-to-gif"]!} />;
}
export default Page;
