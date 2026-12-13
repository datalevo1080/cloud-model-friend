import { createFileRoute } from "@tanstack/react-router";
import { options } from "@/pages/gif-to-webp";

export const Route = createFileRoute("/gif-to-webp")(options);
