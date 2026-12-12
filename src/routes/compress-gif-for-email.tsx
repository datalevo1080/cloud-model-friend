import { createFileRoute } from "@tanstack/react-router";
import { exactIntentOptions } from "@/pages/exact-intent";

export const Route = createFileRoute("/compress-gif-for-email")(exactIntentOptions("/compress-gif-for-email"));
