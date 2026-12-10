import { createFileRoute } from "@tanstack/react-router";

import { CogObsApp } from "@/cogobs/CogObsApp";
import cogobsCss from "@/cogobs/cogobs.css?url";

const title = "سرشک · سامانهٔ رصدخانهٔ شناختی کشور";
const description =
  "سرشک، سامانهٔ رصدخانهٔ شناختی کشور: میدان شواهد، کهن‌الگوها، معیار RC، زنجیرهٔ E0–E5 و کدگذاری و ارزیابی با دادهٔ تمرینی.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: cogobsCss }],
  }),
  component: Index,
});

function Index() {
  return <CogObsApp />;
}
