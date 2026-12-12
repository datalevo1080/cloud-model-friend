import { createFileRoute } from "@tanstack/react-router";
import { exactIntentOptions } from "@/pages/exact-intent";

export const Route = createFileRoute("/compress-gif-to-256kb")(exactIntentOptions("/compress-gif-to-256kb"));
