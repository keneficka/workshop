import { useEffect } from "react";

export default function CosmicDemo() {
  useEffect(() => {
    const src = "https://player.vimeo.com/api/player.js";
    if (document.querySelector(`script[src="${src}"]`)) return;

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ padding: "42.86% 0 0 0", position: "relative" }}>
      <iframe
        src="https://player.vimeo.com/video/1256757680?autopause=0&player_id=0&app_id=58479"
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
        title="Cosmic Demo"
      />
    </div>
  );
}