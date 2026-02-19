import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
const Ring = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spinProgress = interpolate(
    frame,
    [0, fps * 7.5, fps * 8],
    [0, 1, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    }
  );
  const rotation = spinProgress * 360;
  const focusSpring = spring({
    frame,
    fps,
    config: {
      damping: 200,
      mass: 0.8
    }
  });
  const blur = interpolate(focusSpring, [0, 1], [6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const scale = interpolate(focusSpring, [0, 1], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const highlightShift = interpolate(
    spinProgress,
    [0, 0.5, 1],
    [15, -15, 15],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    }
  );
  return /* @__PURE__ */ jsxDEV(
    AbsoluteFill,
    {
      style: {
        justifyContent: "center",
        alignItems: "center",
        filter: `blur(${blur}px)`,
        transform: `scale(${scale})`
      },
      children: [
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "22%",
              width: "42%",
              height: "10%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.22), transparent 65%)",
              opacity: 0.6,
              filter: "blur(6px)"
            }
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 65,
            columnNumber: 7
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            style: {
              width: "46%",
              height: "46%",
              position: "relative",
              transformStyle: "preserve-3d",
              transform: `rotateY(${rotation}deg) rotateX(12deg)`,
              transition: "transform 0.05s linear"
            },
            children: [
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: "18%",
                    borderRadius: "50%",
                    borderWidth: "12px",
                    borderStyle: "solid",
                    borderColor: "#b81f2f",
                    boxShadow: `
              0 0 0 1px rgba(255,255,255,0.4) inset,
              0 0 18px rgba(148, 6, 26, 0.45),
              0 12px 28px rgba(0,0,0,0.35)
            `,
                    background: "radial-gradient(circle at 30% 30%, #ff9fae 0, #b81f2f 40%, #5c0410 95%)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                  },
                  children: /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      style: {
                        width: "64%",
                        height: "64%",
                        borderRadius: "50%",
                        background: "radial-gradient(circle at 50% 20%, #ffffff 0, #f2f2f2 30%, #d0d0d0 70%, #a0a0a0 100%)",
                        boxShadow: "0 0 16px rgba(0,0,0,0.14) inset"
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "<stdin>",
                      lineNumber: 112,
                      columnNumber: 11
                    }
                  )
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 91,
                  columnNumber: 9
                }
              ),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: "18%",
                    borderRadius: "50%",
                    borderWidth: "14px",
                    borderStyle: "solid",
                    borderColor: "transparent",
                    borderBottomColor: "transparent",
                    borderLeftColor: "#7b0e1d",
                    borderRightColor: "#7b0e1d",
                    transform: "rotateZ(12deg) translateZ(-1px)",
                    filter: "brightness(0.9)"
                  }
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 125,
                  columnNumber: 9
                }
              ),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "3%",
                    left: "50%",
                    width: "32%",
                    height: "32%",
                    transform: "translateX(-50%) translateZ(-3px)",
                    borderRadius: "60% / 70%",
                    background: "radial-gradient(circle at 30% 30%, #303030, #050505 70%, #000 100%)",
                    boxShadow: "0 6px 14px rgba(0,0,0,0.6)"
                  }
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 142,
                  columnNumber: 9
                }
              ),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "0%",
                    left: "50%",
                    width: "36%",
                    height: "36%",
                    transform: "translateX(-50%) translateZ(12px)",
                    borderRadius: "58% / 72%",
                    background: "radial-gradient(circle at 30% 20%, #ffe6eb 0, #ff6c7e 26%, #c0172a 60%, #4f020b 100%)",
                    boxShadow: `
              0 0 24px rgba(228, 45, 68, 0.9),
              0 10px 24px rgba(0,0,0,0.6)
            `,
                    overflow: "hidden",
                    positionRendering: "auto"
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          inset: 0,
                          background: `linear-gradient(120deg,
                rgba(255,255,255,0.6) 0%,
                rgba(255,255,255,0.0) 26%,
                rgba(255,255,255,0.0) 60%,
                rgba(255,255,255,0.35) 90%,
                rgba(255,255,255,0.0) 100%
              )`,
                          mixBlendMode: "screen",
                          transform: `translateX(${highlightShift}%)`,
                          opacity: 0.95
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "<stdin>",
                        lineNumber: 178,
                        columnNumber: 11
                      }
                    ),
                    /* @__PURE__ */ jsxDEV(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          inset: "18%",
                          borderRadius: "60% / 70%",
                          background: "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.9) 0, rgba(255,255,255,0) 40%), radial-gradient(circle at 70% 80%, rgba(255,188,203,0.9) 0, rgba(255,188,203,0) 55%)",
                          mixBlendMode: "screen",
                          opacity: 0.9
                        }
                      },
                      void 0,
                      false,
                      {
                        fileName: "<stdin>",
                        lineNumber: 196,
                        columnNumber: 11
                      }
                    )
                  ]
                },
                void 0,
                true,
                {
                  fileName: "<stdin>",
                  lineNumber: 158,
                  columnNumber: 9
                }
              ),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: "18%",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.75), transparent 55%)",
                    mixBlendMode: "screen",
                    opacity: 0.7
                  }
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 210,
                  columnNumber: 9
                }
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 80,
            columnNumber: 7
          }
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 56,
      columnNumber: 5
    }
  );
};
const MyRingShowcase = () => {
  return /* @__PURE__ */ jsxDEV(
    AbsoluteFill,
    {
      style: {
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center"
      },
      children: /* @__PURE__ */ jsxDEV(Ring, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 235,
        columnNumber: 7
      })
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 228,
      columnNumber: 5
    }
  );
};
export {
  MyRingShowcase
};
