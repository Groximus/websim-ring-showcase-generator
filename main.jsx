import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@websim/remotion/player";
import { MyRingShowcase } from "./composition.jsx";
const FPS = 30;
const DURATION_IN_FRAMES = FPS * 8;
const App = () => {
  const captureRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoMime, setVideoMime] = useState(null);
  const [error, setError] = useState(null);
  const [playerKey, setPlayerKey] = useState(0);
  const totalMs = DURATION_IN_FRAMES / FPS * 1e3;
  const handleGenerate = useCallback(async () => {
    setError(null);
    if (!captureRef.current) {
      setError("Preview not ready.");
      return;
    }
    if (!("MediaRecorder" in window)) {
      setError("MediaRecorder is not supported in this browser.");
      return;
    }
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
      setVideoUrl(null);
    }
    const element = captureRef.current;
    const stream = element.captureStream ? element.captureStream(FPS) : element.mozCaptureStream ? element.mozCaptureStream(FPS) : null;
    if (!stream) {
      setError("Unable to capture the preview area.");
      return;
    }
    let mimeType = window.MediaRecorder && window.MediaRecorder.isTypeSupported && (MediaRecorder.isTypeSupported("video/mp4;codecs=h264") ? "video/mp4;codecs=h264" : MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm") || "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    recorder.onerror = (e) => {
      console.error(e);
      setError("Recording error. Try again.");
      setIsGenerating(false);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType });
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setVideoMime(mimeType);
      setIsGenerating(false);
      setProgress(100);
    };
    setIsGenerating(true);
    setProgress(0);
    setPlayerKey((k) => k + 1);
    const startTime = performance.now();
    recorder.start(200);
    const timer = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, elapsed / totalMs * 100);
      setProgress(pct);
      if (elapsed >= totalMs + 250) {
        clearInterval(timer);
        if (recorder.state === "recording") recorder.stop();
      }
    }, 100);
  }, [totalMs, videoUrl]);
  const handleDownload = useCallback(() => {
    if (!videoUrl) return;
    const a = document.createElement("a");
    const isMp4 = videoMime && videoMime.startsWith("video/mp4");
    a.href = videoUrl;
    a.download = isMp4 ? "ring-showcase.mp4" : "ring-showcase.webm";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, [videoUrl, videoMime]);
  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);
  return /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
    /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "capture-wrapper",
        ref: captureRef,
        id: "capture-area",
        style: { width: "100%" },
        children: /* @__PURE__ */ jsxDEV("div", { className: "capture-inner", children: /* @__PURE__ */ jsxDEV(
          Player,
          {
            component: MyRingShowcase,
            durationInFrames: DURATION_IN_FRAMES,
            fps: FPS,
            compositionWidth: 540,
            compositionHeight: 540,
            controls: false,
            loop: false,
            autoPlay: true,
            style: {
              width: "100%",
              height: "100%",
              display: "block"
            }
          },
          playerKey,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 126,
            columnNumber: 11
          }
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 125,
          columnNumber: 9
        })
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 119,
        columnNumber: 7
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "controls", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: "btn",
          onClick: handleGenerate,
          disabled: isGenerating,
          children: isGenerating ? "Generating video\u2026" : "Generate MP4 video"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 146,
          columnNumber: 9
        }
      ),
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "progress-bar", children: /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "progress-fill",
            style: { width: `${progress}%` }
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 156,
            columnNumber: 13
          }
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 155,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "status-text", children: [
          /* @__PURE__ */ jsxDEV("span", { children: isGenerating ? "Rendering in browser\u2026" : videoUrl ? "Completed" : "Idle" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 162,
            columnNumber: 13
          }),
          /* @__PURE__ */ jsxDEV("span", { className: "value", children: [
            Math.round(progress),
            "%"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 169,
            columnNumber: 13
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 161,
          columnNumber: 11
        }),
        error && /* @__PURE__ */ jsxDEV("div", { className: "error-text", children: error }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 171,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 154,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          className: "btn btn-secondary",
          onClick: handleDownload,
          disabled: !videoUrl || isGenerating,
          children: "Download video"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 174,
          columnNumber: 9
        }
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 145,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 118,
    columnNumber: 5
  });
};
createRoot(document.getElementById("app")).render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 186,
  columnNumber: 51
}));
