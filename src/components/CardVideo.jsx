import { useCallback, useEffect, useRef, useState } from "react";

// Stops whichever card video was started last, so only one plays at a time.
let stopCurrent = null;

// A still image with a see-through play button. Nothing downloads or plays
// until it is clicked.
export default function CardVideo({ title, videoUrl, posterUrl }) {
  const video = useRef(null);
  const [state, setState] = useState("idle"); // idle, playing or paused

  // Back to the still image and the play button.
  const reset = useCallback(() => {
    video.current?.load();
    setState("idle");
  }, []);

  useEffect(
    () => () => {
      if (stopCurrent === reset) stopCurrent = null;
    },
    [reset],
  );

  function toggle() {
    if (state === "playing") {
      video.current.pause();
      setState("paused");
      return;
    }
    if (stopCurrent && stopCurrent !== reset) stopCurrent();
    stopCurrent = reset;
    setState("playing");
    // A failed start (missing file, blocked playback) leaves the still image.
    video.current.play().catch((error) => {
      if (error.name !== "AbortError") reset();
    });
  }

  const action = { idle: "Play", playing: "Pause", paused: "Resume" }[state];

  return (
    <button
      type="button"
      className={`card__media card__video card__video--${state}`}
      onClick={toggle}
      aria-label={`${action} the preview of ${title}`}
    >
      <video
        ref={video}
        src={videoUrl}
        poster={posterUrl}
        preload="none"
        muted
        playsInline
        onEnded={reset}
      />
      <span className="card__symbol" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          {state === "idle" ? (
            <path d="M8 5l11 7-11 7z" />
          ) : (
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          )}
        </svg>
      </span>
    </button>
  );
}
