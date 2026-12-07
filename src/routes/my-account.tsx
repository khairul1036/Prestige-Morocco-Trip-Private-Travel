import { createFileRoute, redirect } from "@tanstack/react-router";

// The original site had an empty page here; visitors are sent to online booking instead.
export const Route = createFileRoute("/my-account")({
  beforeLoad: () => {
    throw redirect({ to: "/book-online", statusCode: 301 });
  },
});
