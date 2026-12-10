import { useEffect, useRef } from "react";

import sceneFigure from "@/assets/cognitive-scene.webp.asset.json";
import entryArt from "@/assets/observatory-entry.webp.asset.json";

import markupSource from "./markup.html?raw";

// The prototype's own page markup, with its images pointed at the hosted copies.
const markup = markupSource
  .split("./reference/observatory-entry.webp")
  .join(entryArt.url)
  .replace("./reference/cognitive-scene.webp", sceneFigure.url);
const html = { __html: markup };

export function CogObsApp() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const controller = new AbortController();
    void import("./main.js").then(({ mountCogObs }) => {
      if (controller.signal.aborted) return;
      // A second start needs untouched markup: the prototype fills lists and binds handlers once.
      if (el.dataset["started"]) el.innerHTML = markup;
      el.dataset["started"] = "1";
      mountCogObs(controller.signal);
    });
    return () => {
      controller.abort();
      document.body.classList.remove("mode-contrast", "mode-compact");
    };
  }, []);

  return <div ref={host} dangerouslySetInnerHTML={html} suppressHydrationWarning />;
}
