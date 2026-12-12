import { createFileRoute } from "@tanstack/react-router";
import { exactIntentOptions } from "@/pages/exact-intent";

export const Route = createFileRoute("/compress-gif-for-slack")(exactIntentOptions("/compress-gif-for-slack"));
