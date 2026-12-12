import { createFileRoute } from "@tanstack/react-router";
import { options } from "@/pages/how-to-compress-a-gif-to-256kb";

export const Route = createFileRoute("/blog/how-to-compress-a-gif-to-256kb")(options);
