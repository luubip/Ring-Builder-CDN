import { r as reactExports, j as jsxRuntimeExports, M as MdOutlineZoomOutMap, D as Dialog, n as CloseIcon, i as DialogContent } from "./vendor-C3P1O1B8.js";
import { C as Canvas, O as OrbitControls, d as dt, a as ao, w as wt, c as ce, S as SRGBColorSpace, A as ACESFilmicToneMapping, P as PCFSoftShadowMap, u as useThree, V as Vector3, b as useFrame } from "./vendor-three-wt2jNSuo.js";
import { T as ThreeDErrorBoundary, u as useAssetRegistryReady, M as ModelWrapper } from "./ThreeDErrorBoundary-C3_wncgu.js";
import { V as View360Icon } from "../app.js";
const useIntegerElementFrame = (enabled = true) => {
  const [frame, setFrame] = reactExports.useState(null);
  const [element, setElement] = reactExports.useState(null);
  const callbackRef = reactExports.useCallback((node) => {
    setElement(node);
  }, []);
  reactExports.useEffect(() => {
    if (!enabled || !element || typeof window === "undefined") {
      setFrame(null);
      return;
    }
    const updateFrame = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      const nextFrame = {
        width: Math.floor(width),
        height: Math.floor(height)
      };
      setFrame(
        (current) => current?.width === nextFrame.width && current?.height === nextFrame.height ? current : nextFrame
      );
    };
    updateFrame();
    const resizeObserver = new ResizeObserver(updateFrame);
    resizeObserver.observe(element);
    return () => {
      resizeObserver.disconnect();
    };
  }, [element, enabled]);
  return { frame, callbackRef };
};
const LoadingSpinner = () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-flex tw-items-center tw-justify-center tw-w-full tw-h-full tw-bg-gray-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-animate-spin tw-rounded-full tw-h-8 tw-w-8 tw-border-t-2 tw-border-b-2 tw-border-primary" }) });
function SettingExternalModelViewer({
  modelUrl,
  material,
  shape,
  middleStoneSize,
  onReady
}) {
  const [isFullscreenOpen, setIsFullscreenOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative tw-h-full tw-w-full tw-overflow-hidden tw-bg-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-absolute tw-top-2 tw-left-2 tw-z-20 tw-rounded-full tw-bg-secondary-1 tw-p-1 tw-shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(View360Icon, { className: "tw-w-6 tw-h-6 tw-text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "aria-label": "Open 3D model fullscreen",
          className: "tw-absolute tw-top-2 tw-right-2 tw-z-20 tw-size-8 tw-rounded-full tw-bg-black/70 tw-text-white tw-flex tw-items-center tw-justify-center hover:tw-bg-black",
          onClick: () => setIsFullscreenOpen(true),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(MdOutlineZoomOutMap, { className: "tw-text-lg" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ThreeDErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SettingExternalModelCanvas,
        {
          modelUrl,
          material,
          shape,
          middleStoneSize,
          onReady
        }
      ) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Dialog,
      {
        open: isFullscreenOpen,
        onClose: () => setIsFullscreenOpen(false),
        maxWidth: "lg",
        fullWidth: true,
        slotProps: {
          paper: {
            sx: {
              height: { xs: "92svh", lg: "88svh" },
              maxHeight: { xs: "92svh", lg: "88svh" },
              width: { xs: "96vw", lg: "82vw" },
              maxWidth: { xs: "96vw", lg: "82vw" },
              overflow: "hidden",
              borderRadius: "14px"
            }
          }
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-items-center tw-justify-between tw-px-4 tw-py-3 tw-border-b tw-border-gray-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-items-center tw-gap-2 tw-text-sm tw-text-gray-700", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: shape }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-gray-300", children: "|" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatStoneSizeLabel(middleStoneSize) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-gray-300", children: "|" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: material })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Close 3D model",
                className: "tw-rounded-full tw-p-1 tw-text-gray-500 hover:tw-bg-gray-100 hover:tw-text-gray-700",
                onClick: () => setIsFullscreenOpen(false),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloseIcon, { fontSize: "small" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { sx: { p: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-h-[calc(92svh-56px)] lg:tw-h-[calc(88svh-56px)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThreeDErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingExternalModelCanvas,
            {
              modelUrl,
              material,
              shape,
              middleStoneSize
            }
          ) }) }) }) })
        ]
      }
    )
  ] });
}
function SettingExternalModelCanvas({
  modelUrl,
  material,
  shape,
  middleStoneSize,
  onReady
}) {
  const [isMoving, setIsMoving] = reactExports.useState(false);
  const [showHint, setShowHint] = reactExports.useState(true);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = reactExports.useState(false);
  const moveTimeout = reactExports.useRef(null);
  reactExports.useEffect(() => {
    return () => {
      if (moveTimeout.current !== null) {
        clearTimeout(moveTimeout.current);
      }
    };
  }, []);
  reactExports.useEffect(() => {
    if (!window.matchMedia) {
      return;
    }
    const media = window.matchMedia("(pointer: coarse)");
    const update = () => setIsCoarsePointer(media.matches);
    update();
    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);
  reactExports.useEffect(() => {
    setShowHint(true);
    setIsDragging(false);
    const id = window.setTimeout(() => setShowHint(false), 4e3);
    return () => window.clearTimeout(id);
  }, [material, modelUrl]);
  const isLowPower = isCoarsePointer;
  const { frame: canvasFrame, callbackRef: canvasContainerRef } = useIntegerElementFrame();
  const canvasDpr = reactExports.useMemo(
    () => typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1,
    []
  );
  const registryReady = useAssetRegistryReady();
  if (!registryReady) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-relative tw-h-full tw-w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: canvasContainerRef,
      className: "tw-relative tw-h-full tw-w-full",
      onPointerDown: () => {
        setIsDragging(true);
        setShowHint(false);
      },
      onPointerMove: () => {
        if (showHint) {
          setShowHint(false);
        }
      },
      onPointerUp: () => setIsDragging(false),
      onPointerCancel: () => setIsDragging(false),
      onPointerLeave: () => setIsDragging(false),
      style: {
        cursor: isCoarsePointer ? "auto" : isDragging ? "grabbing" : "grab"
      },
      children: [
        showHint ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-absolute tw-bottom-3 tw-left-1/2 tw--translate-x-1/2 tw-z-30 tw-pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "tw-flex tw-items-center tw-gap-2 tw-px-3 tw-py-1 tw-rounded-full",
            style: { background: "rgba(0, 0, 0, 0.3)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    animation: isCoarsePointer ? "drag-hint-swipe 1.6s ease-in-out infinite" : "none"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "18",
                      height: "10",
                      viewBox: "0 0 18 10",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M6 1L2 5L6 9",
                            stroke: "white",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M12 1L16 5L12 9",
                            stroke: "white",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M2 5H16",
                            stroke: "white",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                          }
                        )
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-xs tw-text-white", children: "Drag to rotate" })
            ]
          }
        ) }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-absolute tw-bottom-3 tw-left-3 tw-z-20 tw-rounded-full tw-bg-white/85 tw-px-3 tw-py-1 tw-text-xs tw-text-gray-700 tw-shadow-sm", children: [
          shape,
          " | ",
          formatStoneSizeLabel(middleStoneSize),
          " | ",
          material
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
          @keyframes drag-hint-swipe {
            0% { transform: translateX(-6px); opacity: 0.7; }
            50% { transform: translateX(6px); opacity: 1; }
            100% { transform: translateX(-6px); opacity: 0.7; }
          }
        ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Canvas,
          {
            className: "tw-absolute tw-left-0 tw-top-0",
            frameloop: "demand",
            shadows: true,
            dpr: [1, canvasDpr],
            camera: { position: [0, 7.5, 8.5], fov: 28, near: 0.35, far: 40 },
            gl: { antialias: true },
            onCreated: ({ gl }) => {
              gl.outputColorSpace = SRGBColorSpace;
              gl.toneMapping = ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.2;
              gl.shadowMap.enabled = true;
              gl.shadowMap.type = PCFSoftShadowMap;
              gl.useLegacyLights = false;
            },
            style: canvasFrame ? {
              width: `${canvasFrame.width}px`,
              height: `${canvasFrame.height}px`
            } : { width: "100%", height: "100%" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalCameraRig, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("color", { attach: "background", args: ["#ffffff"] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 0.35 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "directionalLight",
                {
                  position: [0, 7, 0],
                  intensity: 1.3,
                  castShadow: true,
                  "shadow-mapSize-width": 1024,
                  "shadow-mapSize-height": 1024,
                  "shadow-bias": -25e-5,
                  "shadow-radius": 6,
                  "shadow-camera-near": 0.1,
                  "shadow-camera-far": 20,
                  "shadow-camera-left": -3.5,
                  "shadow-camera-right": 3.5,
                  "shadow-camera-top": 3.5,
                  "shadow-camera-bottom": -3.5
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("directionalLight", { position: [-4, 3, 2], intensity: 1.1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "spotLight",
                {
                  position: [0, 6, -6],
                  angle: 0.35,
                  penumbra: 0.6,
                  intensity: 0.9
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                OrbitControls,
                {
                  enablePan: false,
                  enableZoom: true,
                  maxDistance: 10,
                  minDistance: 6,
                  minPolarAngle: 0,
                  maxPolarAngle: Math.PI / 2.25,
                  makeDefault: true,
                  onStart: () => {
                    if (moveTimeout.current !== null) {
                      clearTimeout(moveTimeout.current);
                    }
                    setIsMoving(true);
                  },
                  onEnd: () => {
                    if (moveTimeout.current !== null) {
                      clearTimeout(moveTimeout.current);
                    }
                    moveTimeout.current = window.setTimeout(
                      () => setIsMoving(false),
                      120
                    );
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ExternalModelScene,
                {
                  modelUrl,
                  material,
                  middleStoneSize,
                  onReady
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(dt, { multisampling: 0, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ao, { aoRadius: 0.15, intensity: 1.6, distanceFalloff: 1.2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  wt,
                  {
                    luminanceThreshold: 1,
                    luminanceSmoothing: 0.2,
                    intensity: 0.18,
                    levels: 4,
                    mipmapBlur: true
                  }
                ),
                !isMoving && !isLowPower ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ce,
                  {
                    focusDistance: 0.015,
                    focalLength: 0.02,
                    bokehScale: 0.15,
                    height: 480
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {})
              ] })
            ]
          }
        )
      ]
    }
  ) });
}
function ExternalCameraRig() {
  const { camera } = useThree();
  const target = reactExports.useMemo(() => new Vector3(0, 1.4, 0), []);
  reactExports.useEffect(() => {
    camera.position.set(0, 4.2, 6);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  }, [camera, target]);
  useFrame(() => {
    camera.lookAt(target);
  });
  return null;
}
function ExternalModelScene({
  modelUrl,
  material,
  onReady
}) {
  reactExports.useEffect(() => {
    onReady?.();
  }, [onReady, modelUrl, material]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    ModelWrapper,
    {
      glbModelSrc: modelUrl,
      material,
      selectedCarat: null,
      modelNumber: 1
    }
  );
}
function formatStoneSizeLabel(value) {
  if (typeof value === "number") {
    return `${value} ct`;
  }
  if (typeof value === "string" && value.trim()) {
    return value;
  }
  return "1 ct";
}
export {
  SettingExternalModelViewer as default
};
