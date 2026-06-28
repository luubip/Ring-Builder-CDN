import { j as jsxRuntimeExports, r as reactExports } from "./vendor-C3P1O1B8.js";
import { u as useAssetRegistryReady, M as ModelWrapper, f as findMaterialProperties, T as ThreeDErrorBoundary } from "./ThreeDErrorBoundary-C3_wncgu.js";
import { A as ASSETS, g as getAssetUrl, a as getStaticShapeImageUrl, b as apiConfig, u as useLocalStorage, c as DetailDialog } from "../app.js";
import { C as Canvas, O as OrbitControls, d as dt, a as ao, w as wt, c as ce, S as SRGBColorSpace, A as ACESFilmicToneMapping, P as PCFSoftShadowMap, e as useProgress, u as useThree, V as Vector3, b as useFrame } from "./vendor-three-wt2jNSuo.js";
const LOCALSTORAGE_RECOMMEND_MAIL_STATUS = "recommend-mail-status";
const shapeCarats = {
  Asscher: ["1.5CT", "2.0CT"],
  Cushion: ["1.5CT", "2.0CT"],
  Emerald: ["1.5CT", "2.0CT"],
  Marquise: ["1.5CT", "2.0CT"],
  Oval: ["1.5CT"],
  Pear: ["1.5CT", "2.0CT"],
  Princess: ["1.5CT", "2.0CT"],
  Radiant: ["1.5CT", "2.0CT"],
  Round: ["0.5CT", "1.0CT", "1.5CT", "2.0CT"],
  Heart: ["1.0CT", "1.5CT", "2.0CT"]
};
const ContactEmailPopup = ({
  open,
  onClose,
  openCloserLookPopup,
  top,
  disableRendering,
  openContactPopup
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `tw-absolute ${top ? top : "tw-top-6"}`,
      style: {
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "all 0.3s ease",
        visibility: open ? "visible" : "hidden"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-w-80 tw-inline-flex tw-flex-col tw-items-end tw-justify-start tw-shadow-[0px_2px_6px_0px_rgba(112,76,221,0.15)] ", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-self-stretch tw-overflow-hidden tw-rounded-xl tw-bg-white tw-flex tw-flex-col tw-items-start tw-justify-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-self-stretch tw-inline-flex tw-items-start tw-justify-start tw-gap-4 tw-bg-violet-500 tw-py-3 tw-pl-4 tw-pr-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex-1 tw-text-sm tw-font-bold tw-leading-5 tw-text-white tw-font-['Manrope']", children: [
            "This is a sample visualization.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Final rendering will be generated from your provided 3D model.",
            " "
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              className: "tw-cursor-pointer",
              onClick: () => onClose(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M16.7729 15.7124C17.0658 16.0053 17.0658 16.4802 16.7729 16.773C16.48 17.0659 16.0052 17.0659 15.7123 16.773L7.22699 8.28777C6.9341 7.99487 6.9341 7.52 7.22699 7.22711C7.51989 6.93421 7.99476 6.93421 8.28765 7.22711L16.7729 15.7124Z",
                    fill: "white"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M7.22706 15.7124L15.7123 7.22711C16.0052 6.93421 16.4801 6.93421 16.773 7.22711C17.0659 7.52 17.0659 7.99487 16.773 8.28777L8.28772 16.773C7.99483 17.0659 7.51996 17.0659 7.22706 16.773C6.93417 16.4802 6.93417 16.0053 7.22706 15.7124Z",
                    fill: "white"
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-self-stretch tw-flex tw-flex-col tw-items-start tw-justify-start tw-px-4 tw-pt-3 tw-pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-self-stretch tw-text-xs tw-font-normal tw-leading-5 tw-text-zinc-900 tw-font-['Manrope'] ", children: "Contact us via email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-text-center tw-text-base tw-font-bold tw-leading-6 tw-text-violet-500 tw-underline tw-font-['Manrope'] tw-cursor-pointer",
              onClick: () => openContactPopup(),
              children: "sales@gemtheon.com"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-self-stretch tw-inline-flex tw-items-center tw-justify-start tw-gap-4 tw-bg-white tw-px-4 tw-pt-2 tw-pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-flex-1 tw-text-xs tw-font-normal tw-leading-5 tw-text-zinc-600 tw-font-['Manrope']", children: "We'll render the 3D model just the way you want it from your CAD file (3D files)!" }),
          disableRendering ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-rounded-[30px] tw-bg-violet-500 tw-px-3 tw-py-1.5 tw-cursor-pointer",
              onClick: () => openCloserLookPopup(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-justify-center tw-text-xs tw-font-medium tw-leading-5 tw-text-white tw-font-['Manrope']", children: "Got it!" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {})
        ] })
      ] }) })
    }
  );
};
const normalizeCaratValue = (value) => {
  if (typeof value === "number") return value;
  if (!value) return null;
  const parsed = parseFloat(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
};
const pickCaratLabel = (preferred, options) => {
  if (!options || options.length === 0) return null;
  const preferredValue = normalizeCaratValue(preferred);
  if (preferredValue === null) {
    return options[0];
  }
  let closestLabel = options[0];
  let smallestDiff = Number.POSITIVE_INFINITY;
  options.forEach((label) => {
    const optionValue = normalizeCaratValue(label);
    if (optionValue === null) return;
    const diff = Math.abs(optionValue - preferredValue);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      closestLabel = label;
    }
  });
  return closestLabel;
};
const MODEL_PATHS = [
  ASSETS.THREE_D.MODELS_2.R1_FIX,
  ASSETS.THREE_D.MODELS_2.R2,
  ASSETS.THREE_D.MODELS_2.R3_FIX,
  ASSETS.THREE_D.MODELS_2.R4,
  ASSETS.THREE_D.MODELS_2.R5_FIX,
  ASSETS.THREE_D.MODELS_2.R6_FIX,
  ASSETS.THREE_D.MODELS_2.R7_FIX,
  ASSETS.THREE_D.MODELS_2.THREE_STONE,
  ASSETS.THREE_D.MODELS_2.BAGUETTE,
  ASSETS.THREE_D.MODELS_2.PAVE,
  ASSETS.THREE_D.MODELS_2.CHANNEL,
  ASSETS.THREE_D.MODELS_2.VINTAGE,
  ASSETS.THREE_D.MODELS_2.NATURE_INSPIRED
];
const parserModelPath = (modelNumber) => {
  const idx = Math.max(0, Math.min(modelNumber - 1, MODEL_PATHS.length - 1));
  return MODEL_PATHS[idx];
};
const ModelLoadingOverlay = () => {
  const { active } = useProgress();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "tw-pointer-events-none tw-absolute tw-inset-0 tw-z-20 tw-flex tw-items-center tw-justify-center tw-bg-white",
      style: { opacity: active ? 1 : 0, transition: "opacity 0.35s ease" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-col tw-items-center tw-gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-h-9 tw-w-9 tw-animate-spin tw-rounded-full tw-border-[3px] tw-border-gray-200 tw-border-t-[#7F5AF0]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-xs tw-text-gray-500", children: "Loading 3D preview…" })
      ] })
    }
  );
};
const Ring3DShow = ({
  material,
  shape,
  middleStoneSize,
  modelNumber,
  modelUrl
}) => {
  const [isMoving, setIsMoving] = reactExports.useState(false);
  const [showHint, setShowHint] = reactExports.useState(true);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = reactExports.useState(false);
  const moveTimeout = reactExports.useRef(null);
  const cameraControls = {
    height: 4.2,
    distance: 6,
    fov: 38,
    targetX: 0,
    targetY: 1.4,
    targetZ: 0
  };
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
  const selectedShape = Object.keys(shapeCarats).find(
    (s) => s.toLowerCase() === shape.toLowerCase()
  );
  const carats = selectedShape ? shapeCarats[selectedShape] : shapeCarats["Round"];
  const registryReady = useAssetRegistryReady();
  const glbModelSrc = reactExports.useMemo(() => {
    if (!registryReady) return null;
    if (modelUrl?.trim()) {
      return modelUrl.trim();
    }
    const carat = pickCaratLabel(middleStoneSize, carats);
    if (!modelNumber) return null;
    if (modelNumber === 1) {
      return carats && carat ? getAssetUrl(
        `/3d-models/${selectedShape || "Round"} ${carat || "0.5CT"}.glb`
      ) : null;
    }
    return getAssetUrl(parserModelPath(modelNumber - 1));
  }, [carats, middleStoneSize, modelNumber, modelUrl, selectedShape, registryReady]);
  const selectedCarat = reactExports.useMemo(() => {
    const carat = pickCaratLabel(middleStoneSize, carats);
    if (!carat) return null;
    if (modelNumber !== 1) {
      return carat;
    }
    return pickCaratLabel(middleStoneSize, [
      "0.5CT",
      "1.0CT",
      "1.5CT",
      "2.0CT"
    ]);
  }, [carats, middleStoneSize, modelNumber]);
  reactExports.useEffect(() => {
    setShowHint(true);
    setIsDragging(false);
    const id = window.setTimeout(() => setShowHint(false), 4e3);
    return () => window.clearTimeout(id);
  }, [glbModelSrc, material]);
  if (!registryReady) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center tw-bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-h-9 tw-w-9 tw-animate-spin tw-rounded-full tw-border-[3px] tw-border-gray-200 tw-border-t-[#7F5AF0]" }) });
  }
  if (!glbModelSrc) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-flex tw-h-full tw-w-full tw-items-center tw-justify-center tw-text-sm tw-text-gray-400", children: "No 3D model available" });
  }
  const isLowPower = isCoarsePointer;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-w-full tw-h-full tw-flex tw-flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "tw-relative tw-w-full tw-h-full",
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(ModelLoadingOverlay, {}),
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
            className: "tw-absolute tw-inset-0 tw-w-full tw-h-full",
            frameloop: "demand",
            shadows: true,
            dpr: [1, 2],
            camera: { position: [0, 7.5, 8.5], fov: 28, near: 0.35, far: 40 },
            gl: {
              antialias: true
            },
            onCreated: ({ gl }) => {
              gl.outputColorSpace = SRGBColorSpace;
              gl.toneMapping = ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.2;
              gl.shadowMap.enabled = true;
              gl.shadowMap.type = PCFSoftShadowMap;
              gl.useLegacyLights = false;
            },
            style: { width: "100%", height: "100%" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CameraRig,
                {
                  height: cameraControls.height,
                  distance: cameraControls.distance,
                  fov: cameraControls.fov,
                  targetX: cameraControls.targetX,
                  targetY: cameraControls.targetY,
                  targetZ: cameraControls.targetZ
                }
              ),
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
                    if (moveTimeout.current !== null)
                      clearTimeout(moveTimeout.current);
                    setIsMoving(true);
                  },
                  onEnd: () => {
                    if (moveTimeout.current !== null)
                      clearTimeout(moveTimeout.current);
                    moveTimeout.current = window.setTimeout(
                      () => setIsMoving(false),
                      120
                    );
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ModelWrapper,
                {
                  glbModelSrc,
                  material,
                  modelNumber,
                  selectedCarat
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
};
const CameraRig = ({
  height,
  distance,
  fov,
  targetX,
  targetY,
  targetZ
}) => {
  const { camera } = useThree();
  const target = reactExports.useMemo(() => new Vector3(), []);
  reactExports.useEffect(() => {
    target.set(targetX, targetY, targetZ);
    camera.position.set(0, height, Math.max(0.1, distance));
    camera.updateProjectionMatrix();
    camera.lookAt(target);
  }, [camera, height, distance, fov, target, targetX, targetY, targetZ]);
  useFrame(() => {
    camera.lookAt(target);
  });
  return null;
};
const CaratReviewSelect = (props) => {
  const { carat, onSelect, options } = props;
  const [isOpen, setIsOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "tw-w-28 tw-pl-3 tw-pr-2.5 tw-py-2 tw-relative tw-rounded-xl tw-inline-flex tw-justify-start tw-items-center tw-gap-2 tw-cursor-pointer",
        onClick: () => setIsOpen(!isOpen),
        style: {
          background: isOpen ? "linear-gradient(to right, #2e1065, #8b5cf6)" : "white",
          transition: "all 0.3s ease",
          border: isOpen ? "none" : "1px solid #E8E8E8"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "tw-flex-1 tw-justify-start  tw-text-xs tw-font-medium tw-leading-5",
              style: {
                color: isOpen ? "white" : "#18181B",
                transition: "all 0.3s ease"
              },
              children: carat
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "block" : "none"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M11.6199 9.21688C11.5091 9.21688 11.3982 9.17604 11.3107 9.08854L7.50739 5.28521C7.22739 5.00521 6.77239 \r\n            5.00521 6.49239 5.28521L2.68906 9.08854C2.51989 9.25771 2.23989 9.25771 2.07072 9.08854C1.90156 8.91937 1.90156 \r\n            8.63938 2.07072 8.47021L5.87406 4.66687C6.49239 4.04854 7.50156 4.04854 8.12572 4.66687L11.9291 8.47021C12.0982 \r\n            8.63938 12.0982 8.91937 11.9291 9.08854C11.8416 9.17021 11.7307 9.21688 11.6199 9.21688Z",
                  fill: "white"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "none" : "block"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M6.99989 9.79939C6.59156 9.79939 6.18322 9.64189 5.87406 9.33272L2.07072 5.52939C1.90156 5.36022 1.90156 5.08022 2.07072 4.91105C2.23989 4.74189 2.51989 4.74189 2.68906 4.91105L6.49239 8.71439C6.77239 8.99439 7.22739 8.99439 7.50739 8.71439L11.3107 4.91105C11.4799 4.74189 11.7599 4.74189 11.9291 4.91105C12.0982 5.08022 12.0982 5.36022 11.9291 5.52939L8.12572 9.33272C7.81656 9.64189 7.40822 9.79939 6.99989 9.79939Z",
                    fill: "url(#paint0_linear_2430_20985)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: "paint0_linear_2430_20985",
                    x1: "-0.842593",
                    y1: "7.29179",
                    x2: "14.4267",
                    y2: "7.29179",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                    ]
                  }
                ) })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "tw-w-40 tw-py-2.5 tw-left-0 tw-absolute tw-bg-white tw-rounded-xl tw-z-20\r\n          tw-shadow-[0px_2px_6px_0px_rgba(112,76,221,0.15)] tw-outline tw-outline-[0.50px] tw-outline-offset-[-0.50px]\r\n        tw-outline-indigo-300 tw-inline-flex tw-flex-col tw-justify-start tw-items-start tw-gap-0.5 tw-overflow-hidden",
        style: {
          bottom: "calc(100% + 4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "all 0.3s ease"
        },
        children: options.map((c) => {
          const isSelected = c === carat;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-self-stretch tw-pl-2.5 tw-pr-3 tw-py-[5px] tw-flex tw-flex-col \r\n              tw-justify-start tw-items-start tw-gap-2.5 tw-cursor-pointer\r\n             hover:tw-bg-[#DFE3FF]",
              style: {
                transition: "all 0.2s ease"
              },
              onClick: () => {
                onSelect(c);
                setIsOpen(false);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-inline-flex tw-justify-start tw-items-center tw-gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `tw-justify-start tw-text-xs tw-font-normal tw-leading-5 ${isSelected ? "tw-text-indigo-600" : "tw-text-zinc-600"}`,
                  children: c
                }
              ) })
            }
          );
        })
      }
    )
  ] });
};
const CaratOptions = {
  Asscher: {
    carats: ["1.5CT", "2.0CT"]
  },
  Cushion: {
    carats: ["1.5CT", "2.0CT"]
  },
  Emerald: {
    carats: ["1.5CT", "2.0CT"]
  },
  Heart: {
    carats: ["1.0CT", "1.5CT", "2.0CT"]
  },
  Marquise: {
    carats: ["1.5CT"]
  },
  Oval: {
    carats: ["1.5CT"]
  },
  Pear: {
    carats: ["1.5CT", "2.0CT"]
  },
  Princess: {
    carats: ["1.5CT", "2.0CT"]
  },
  Radiant: {
    carats: ["1.5CT", "2.0CT"]
  },
  Round: {
    carats: ["0.5CT", "1.0CT", "1.5CT", "2.0CT"]
  }
};
const ColorReviewSelect = (props) => {
  const { material, chooseMaterial } = props;
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const bg = material.includes("Yellow") ? "tw-bg-yellow-400" : material.includes("Rose") ? "tw-bg-[#DEA193]" : "tw-bg-gray-300";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "tw-w-40 tw-pl-3 tw-pr-2.5 tw-py-2 tw-relative tw-rounded-xl tw-inline-flex tw-justify-start tw-items-center tw-gap-2 tw-cursor-pointer",
        onClick: () => setIsOpen(!isOpen),
        style: {
          background: isOpen ? "linear-gradient(to right, #2e1065, #8b5cf6)" : "white",
          transition: "all 0.3s ease",
          border: isOpen ? "none" : "1px solid #E8E8E8"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `tw-w-3 tw-h-3 ${bg} tw-rounded-full` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-flex-1 tw-justify-start  tw-text-xs tw-font-medium tw-leading-5",
              style: {
                color: isOpen ? "white" : "#18181B",
                transition: "all 0.3s ease"
              },
              children: material
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "block" : "none"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M11.6199 9.21688C11.5091 9.21688 11.3982 9.17604 11.3107 9.08854L7.50739 5.28521C7.22739 5.00521 6.77239 \r\n            5.00521 6.49239 5.28521L2.68906 9.08854C2.51989 9.25771 2.23989 9.25771 2.07072 9.08854C1.90156 8.91937 1.90156 \r\n            8.63938 2.07072 8.47021L5.87406 4.66687C6.49239 4.04854 7.50156 4.04854 8.12572 4.66687L11.9291 8.47021C12.0982 \r\n            8.63938 12.0982 8.91937 11.9291 9.08854C11.8416 9.17021 11.7307 9.21688 11.6199 9.21688Z",
                  fill: "white"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "none" : "block"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M6.99989 9.79939C6.59156 9.79939 6.18322 9.64189 5.87406 9.33272L2.07072 5.52939C1.90156 5.36022 1.90156 5.08022 2.07072 4.91105C2.23989 4.74189 2.51989 4.74189 2.68906 4.91105L6.49239 8.71439C6.77239 8.99439 7.22739 8.99439 7.50739 8.71439L11.3107 4.91105C11.4799 4.74189 11.7599 4.74189 11.9291 4.91105C12.0982 5.08022 12.0982 5.36022 11.9291 5.52939L8.12572 9.33272C7.81656 9.64189 7.40822 9.79939 6.99989 9.79939Z",
                    fill: "url(#paint0_linear_2430_20985)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: "paint0_linear_2430_20985",
                    x1: "-0.842593",
                    y1: "7.29179",
                    x2: "14.4267",
                    y2: "7.29179",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                    ]
                  }
                ) })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "tw-w-40 tw-py-2.5 tw-left-0 tw-absolute tw-bg-white tw-rounded-xl tw-z-20\r\n          tw-shadow-[0px_2px_6px_0px_rgba(112,76,221,0.15)] tw-outline tw-outline-[0.50px] tw-outline-offset-[-0.50px]\r\n        tw-outline-indigo-300 tw-inline-flex tw-flex-col tw-justify-start tw-items-start tw-gap-0.5 tw-overflow-hidden",
        style: {
          bottom: "calc(100% + 4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "all 0.3s ease"
        },
        children: ["White Gold", "Yellow Gold", "Rose Gold"].map((metal) => {
          const isSelected = material === metal;
          const bg2 = metal.includes("Yellow") ? "tw-bg-yellow-400" : metal.includes("Rose") ? "tw-bg-[#DEA193]" : "tw-bg-gray-300";
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-self-stretch tw-pl-2.5 tw-pr-3 tw-py-[5px] tw-flex tw-flex-col \r\n              tw-justify-start tw-items-start tw-gap-2.5 tw-cursor-pointer\r\n             hover:tw-bg-[#DFE3FF]",
              style: {
                transition: "all 0.2s ease"
              },
              onClick: () => {
                chooseMaterial(
                  metal
                );
                setIsOpen(false);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-inline-flex tw-justify-start tw-items-center tw-gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-w-5 tw-h-5 tw-relative tw-flex tw-justify-center tw-items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "17",
                      height: "17",
                      viewBox: "0 0 17 17",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      className: "tw-absolute",
                      style: {
                        display: isSelected ? "block" : "none"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M15.4167 8.33333C15.4167 4.42132 12.2453 1.25 8.33333 1.25C4.42132 1.25 1.25 4.42132 1.25 8.33333C1.25 12.2453 4.42132 15.4167 8.33333 15.4167V16.6667C3.73096 16.6667 0 12.9357 0 8.33333C0 3.73096 3.73096 0 8.33333 0C12.9357 0 16.6667 3.73096 16.6667 8.33333C16.6667 12.9357 12.9357 16.6667 8.33333 16.6667V15.4167C12.2453 15.4167 15.4167 12.2453 15.4167 8.33333Z",
                            fill: "url(#paint0_linear_2821_956)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "linearGradient",
                          {
                            id: "paint0_linear_2821_956",
                            x1: "-4.59259",
                            y1: "8.33334",
                            x2: "20.5741",
                            y2: "8.33334",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                            ]
                          }
                        ) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `tw-w-3 tw-h-3 tw-left-[4.17px] tw-top-[4.17px] tw-absolute  ${bg2} tw-rounded-full`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-justify-start tw-text-zinc-600 tw-text-xs tw-font-normal tw-leading-5", children: metal })
              ] })
            },
            metal
          );
        })
      }
    )
  ] });
};
const models = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const ModelSelectReview = (props) => {
  const { model, chooseModel } = props;
  const [isOpen, setIsOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "tw-w-32 tw-pl-3 tw-pr-2.5 tw-py-2 tw-relative tw-rounded-xl tw-inline-flex tw-justify-start tw-items-center tw-gap-2 tw-cursor-pointer",
        onClick: () => setIsOpen(!isOpen),
        style: {
          background: isOpen ? "linear-gradient(to right, #2e1065, #8b5cf6)" : "white",
          transition: "all 0.3s ease",
          border: isOpen ? "none" : "1px solid #E8E8E8"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "tw-flex-1 tw-justify-start  tw-text-xs tw-font-medium tw-leading-5",
              style: {
                color: isOpen ? "white" : "#18181B",
                transition: "all 0.3s ease"
              },
              children: [
                "Example ",
                model
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "block" : "none"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M11.6199 9.21688C11.5091 9.21688 11.3982 9.17604 11.3107 9.08854L7.50739 5.28521C7.22739 5.00521 6.77239 \r\n            5.00521 6.49239 5.28521L2.68906 9.08854C2.51989 9.25771 2.23989 9.25771 2.07072 9.08854C1.90156 8.91937 1.90156 \r\n            8.63938 2.07072 8.47021L5.87406 4.66687C6.49239 4.04854 7.50156 4.04854 8.12572 4.66687L11.9291 8.47021C12.0982 \r\n            8.63938 12.0982 8.91937 11.9291 9.08854C11.8416 9.17021 11.7307 9.21688 11.6199 9.21688Z",
                  fill: "white"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "none" : "block"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M6.99989 9.79939C6.59156 9.79939 6.18322 9.64189 5.87406 9.33272L2.07072 5.52939C1.90156 5.36022 1.90156 5.08022 2.07072 4.91105C2.23989 4.74189 2.51989 4.74189 2.68906 4.91105L6.49239 8.71439C6.77239 8.99439 7.22739 8.99439 7.50739 8.71439L11.3107 4.91105C11.4799 4.74189 11.7599 4.74189 11.9291 4.91105C12.0982 5.08022 12.0982 5.36022 11.9291 5.52939L8.12572 9.33272C7.81656 9.64189 7.40822 9.79939 6.99989 9.79939Z",
                    fill: "url(#paint0_linear_2430_20985)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: "paint0_linear_2430_20985",
                    x1: "-0.842593",
                    y1: "7.29179",
                    x2: "14.4267",
                    y2: "7.29179",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                    ]
                  }
                ) })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "tw-w-full tw-py-2.5 tw-left-0 tw-absolute tw-bg-white tw-rounded-xl tw-z-20\r\n          tw-shadow-[0px_2px_6px_0px_rgba(112,76,221,0.15)] tw-outline tw-outline-[0.50px] tw-outline-offset-[-0.50px]\r\n        tw-outline-indigo-300 tw-inline-flex tw-flex-col tw-justify-start tw-items-start tw-gap-0.5 tw-overflow-hidden",
        style: {
          bottom: "calc(100% + 4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "all 0.3s ease"
        },
        children: models.map((modelNumber) => {
          const isSelected = model === modelNumber;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-self-stretch tw-pl-2.5 tw-pr-3 tw-py-[5px] tw-flex tw-flex-col \r\n              tw-justify-start tw-items-start tw-gap-2.5 tw-cursor-pointer\r\n             hover:tw-bg-[#DFE3FF]",
              style: {
                transition: "all 0.2s ease"
              },
              onClick: () => {
                chooseModel(modelNumber);
                setIsOpen(false);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-inline-flex tw-justify-start tw-items-center tw-gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `tw-justify-start tw-text-xs tw-font-normal tw-leading-5 ${isSelected ? "tw-text-indigo-600" : "tw-text-zinc-600"}`,
                  children: [
                    "Example ",
                    modelNumber
                  ]
                }
              ) })
            },
            modelNumber
          );
        })
      }
    )
  ] });
};
const shapesModel1 = [
  "Round",
  "Princess",
  "Cushion",
  "Oval",
  "Emerald",
  "Pear",
  "Marquise",
  "Radiant",
  "Asscher",
  "Heart"
];
const ShapeReviewSelect = (props) => {
  const { modelNumber, changeShape } = props;
  const [isOpen, setIsOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (modelNumber !== 1 && props.currentShape !== "Round") {
      changeShape("Round");
    } else if (modelNumber == 1 && !shapesModel1.includes(props.currentShape)) {
      changeShape("Round");
    }
  }, [changeShape, modelNumber, props.currentShape]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "tw-w-28 tw-pl-3 tw-pr-2.5 tw-py-2 tw-relative tw-rounded-xl tw-inline-flex tw-justify-start tw-items-center tw-gap-2 tw-cursor-pointer",
        onClick: () => setIsOpen(!isOpen),
        style: {
          background: isOpen ? "linear-gradient(to right, #2e1065, #8b5cf6)" : "white",
          transition: "all 0.3s ease",
          border: isOpen ? "none" : "1px solid #E8E8E8"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "tw-flex-1 tw-justify-start  tw-text-xs tw-font-medium tw-leading-5",
              style: {
                color: isOpen ? "white" : "#18181B",
                transition: "all 0.3s ease"
              },
              children: props.currentShape
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "block" : "none"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M11.6199 9.21688C11.5091 9.21688 11.3982 9.17604 11.3107 9.08854L7.50739 5.28521C7.22739 5.00521 6.77239 \r\n            5.00521 6.49239 5.28521L2.68906 9.08854C2.51989 9.25771 2.23989 9.25771 2.07072 9.08854C1.90156 8.91937 1.90156 \r\n            8.63938 2.07072 8.47021L5.87406 4.66687C6.49239 4.04854 7.50156 4.04854 8.12572 4.66687L11.9291 8.47021C12.0982 \r\n            8.63938 12.0982 8.91937 11.9291 9.08854C11.8416 9.17021 11.7307 9.21688 11.6199 9.21688Z",
                  fill: "white"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              style: {
                display: isOpen ? "none" : "block"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M6.99989 9.79939C6.59156 9.79939 6.18322 9.64189 5.87406 9.33272L2.07072 5.52939C1.90156 5.36022 1.90156 5.08022 2.07072 4.91105C2.23989 4.74189 2.51989 4.74189 2.68906 4.91105L6.49239 8.71439C6.77239 8.99439 7.22739 8.99439 7.50739 8.71439L11.3107 4.91105C11.4799 4.74189 11.7599 4.74189 11.9291 4.91105C12.0982 5.08022 12.0982 5.36022 11.9291 5.52939L8.12572 9.33272C7.81656 9.64189 7.40822 9.79939 6.99989 9.79939Z",
                    fill: "url(#paint0_linear_2430_20985)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: "paint0_linear_2430_20985",
                    x1: "-0.842593",
                    y1: "7.29179",
                    x2: "14.4267",
                    y2: "7.29179",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                    ]
                  }
                ) })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "tw-w-full tw-py-2.5 tw-left-0 tw-absolute tw-bg-white tw-rounded-xl tw-z-20\r\n          tw-shadow-[0px_2px_6px_0px_rgba(112,76,221,0.15)] tw-outline tw-outline-[0.50px] tw-outline-offset-[-0.50px]\r\n        tw-outline-indigo-300 tw-inline-flex tw-flex-col tw-justify-start tw-items-start tw-gap-0.5 tw-overflow-hidden",
        style: {
          bottom: "calc(100% + 4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "all 0.3s ease"
        },
        children: [
          {
            id: "Round",
            name: "Round",
            image: getStaticShapeImageUrl("Round")
          },
          {
            id: "Princess",
            name: "Princess",
            image: getStaticShapeImageUrl("Princess")
          },
          {
            id: "Cushion",
            name: "Cushion",
            image: getStaticShapeImageUrl("Cushion")
          },
          {
            id: "Oval",
            name: "Oval",
            image: getStaticShapeImageUrl("Oval")
          },
          {
            id: "Emerald",
            name: "Emerald",
            image: getStaticShapeImageUrl("Emerald")
          },
          {
            id: "Pear",
            name: "Pear",
            image: getStaticShapeImageUrl("Pear")
          },
          {
            id: "Marquise",
            name: "Marquise",
            image: getStaticShapeImageUrl("Marquise")
          },
          {
            id: "Radiant",
            name: "Radiant",
            image: getStaticShapeImageUrl("Radiant")
          },
          {
            id: "Asscher",
            name: "Asscher",
            image: getStaticShapeImageUrl("Asscher")
          },
          {
            id: "Heart",
            name: "Heart",
            image: getStaticShapeImageUrl("Heart")
          }
        ].filter((shape) => {
          if (modelNumber !== 1) {
            if (shape.name === "Round") {
              return true;
            } else {
              return false;
            }
          }
          return true;
        }).map((shape) => {
          const isSelected = props.currentShape === shape.name;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-self-stretch tw-pl-2.5 tw-pr-3 tw-py-[5px] tw-flex tw-flex-col \r\n              tw-justify-start tw-items-start tw-gap-2.5 tw-cursor-pointer\r\n             hover:tw-bg-[#DFE3FF]",
              style: {
                transition: "all 0.2s ease"
              },
              onClick: () => {
                props.changeShape(shape.name);
                setIsOpen(false);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-inline-flex tw-justify-start tw-items-center tw-gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `tw-justify-start tw-text-xs tw-font-normal tw-leading-5 ${isSelected ? "tw-text-indigo-600" : "tw-text-zinc-600"}`,
                  children: shape.name
                }
              ) })
            }
          );
        })
      }
    )
  ] });
};
const ThreeDModelDialog = (props) => {
  const {
    material,
    shape,
    middleStoneSize,
    modelUrl,
    handleClose,
    openCloserLookPopup,
    openContactPopup
  } = props;
  const [openMailContact, setOpenMailContact] = reactExports.useState(false);
  const isDemoMode = apiConfig.getMode() === "demo";
  const [hasShowMailPopup, setHaveShowMailPopup] = useLocalStorage(
    LOCALSTORAGE_RECOMMEND_MAIL_STATUS,
    "false"
  );
  reactExports.useEffect(() => {
    if (isDemoMode) return;
    if (hasShowMailPopup === "true") return;
    setTimeout(() => {
      setOpenMailContact(true);
      setHaveShowMailPopup("true");
    }, 2e3);
  }, [hasShowMailPopup, setHaveShowMailPopup, isDemoMode]);
  const materialProperty = findMaterialProperties(material);
  const [materialState, setMaterialState] = reactExports.useState(materialProperty.label);
  const [shapeState, setShapeState] = reactExports.useState(shape);
  const [modelNumber, setModelNumber] = reactExports.useState(1);
  const normalizeCaratValue2 = (value) => {
    if (typeof value === "number") return value;
    if (!value) return null;
    const parsed = parseFloat(String(value).replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  };
  const pickCaratLabel2 = (preferred, options) => {
    if (!options.length) return void 0;
    const preferredValue = normalizeCaratValue2(preferred);
    if (preferredValue === null) {
      return options[0];
    }
    let closestLabel = options[0];
    let smallestDiff = Number.POSITIVE_INFINITY;
    options.forEach((label) => {
      const optionValue = normalizeCaratValue2(label);
      if (optionValue === null) return;
      const diff = Math.abs(optionValue - preferredValue);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closestLabel = label;
      }
    });
    return closestLabel;
  };
  const selectedShapeKey = Object.keys(shapeCarats).find(
    (s) => s.toLowerCase() === shapeState.toLowerCase()
  );
  const caratOptions = selectedShapeKey ? shapeCarats[selectedShapeKey] : ["0.5CT"];
  const [caratState, setCaratState] = reactExports.useState(
    () => pickCaratLabel2(middleStoneSize, caratOptions)
  );
  reactExports.useEffect(() => {
    setCaratState(pickCaratLabel2(middleStoneSize, caratOptions));
  }, [selectedShapeKey, middleStoneSize, shapeState]);
  reactExports.useEffect(() => {
    const metalSelected = props?.currentSetting?.metal;
    if (metalSelected) {
      const materialParser = findMaterialProperties(material);
      setMaterialState(materialParser.label);
    }
  }, [material, props?.currentSetting?.metal]);
  const carats = reactExports.useMemo(() => {
    if (!modelNumber) return [];
    if (modelNumber === 1) {
      return CaratOptions?.[shape]?.carats ?? ["0.5CT"];
    }
    return ["0.5CT", "1.0CT", "1.5CT", "2.0CT"];
  }, [modelNumber, shape]);
  return (
    // Reuse the shared detail-modal shell (rounded panel, backdrop, Escape /
    // click-out close, scroll lock) and its z-index stacking — stackIndex 1
    // sits above the Setting Detail modal without any z-index hack.
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DetailDialog,
      {
        open: true,
        onClose: handleClose,
        stackIndex: 1,
        panelClassName: "tw-h-[min(94svh,848px)] tw-w-[min(94vw,848px)]",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-relative tw-flex tw-h-full tw-w-full tw-flex-col tw-items-center tw-bg-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-row tw-absolute tw-left-5 tw-top-5 tw-z-10 tw-items-center tw-gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-property-1": "L",
                className: "tw-flex tw-flex-row tw-items-center tw-justify-start tw-gap-2.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "36",
                      height: "36",
                      viewBox: "0 0 36 36",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M6.17249 28.658L10.902 29.8391L10.9046 26.725L1.7998 18.7544L6.17249 28.658Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M29.8303 7.34473L22.2254 21.7938L18.0026 23.9083L13.7798 21.7938L6.17236 7.34473L7.8653 20.9759L17.9493 29.7746L18.0013 29.8203L18.0534 29.7746L28.1374 20.9759L29.8303 7.34473Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M25.0957 26.725L25.0982 29.8391L29.8278 28.6999L34.2005 18.7544L25.0957 26.725Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M18.0011 20.3559L22.8576 13.259L18.0011 6.16211L13.1445 13.259H13.1458L18.0011 20.3559Z",
                            fill: "#0F0D72"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      width: "77",
                      height: "10",
                      viewBox: "0 0 77 10",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M68.5508 9.74988V0.129883H70.6178L74.4658 5.86288V0.129883H76.6888V9.74988H74.6088L70.7868 4.23788V9.74988H68.5508Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M62.3355 9.88C61.5122 9.88 60.7928 9.74133 60.1775 9.464C59.5622 9.178 59.0465 8.801 58.6305 8.333C58.2232 7.85633 57.9155 7.32333 57.7075 6.734C57.4995 6.14467 57.3955 5.54233 57.3955 4.927C57.3955 4.31167 57.4995 3.71367 57.7075 3.133C57.9155 2.54367 58.2232 2.015 58.6305 1.547C59.0465 1.079 59.5622 0.706334 60.1775 0.429001C60.7928 0.143 61.5122 0 62.3355 0C63.1502 0 63.8652 0.143 64.4805 0.429001C65.0958 0.706334 65.6072 1.079 66.0145 1.547C66.4305 2.015 66.7425 2.54367 66.9505 3.133C67.1585 3.71367 67.2625 4.31167 67.2625 4.927C67.2625 5.54233 67.1585 6.14467 66.9505 6.734C66.7425 7.32333 66.4305 7.85633 66.0145 8.333C65.6072 8.801 65.0958 9.178 64.4805 9.464C63.8652 9.74133 63.1502 9.88 62.3355 9.88ZM62.3355 7.865C62.8988 7.865 63.3712 7.722 63.7525 7.436C64.1425 7.15 64.4328 6.786 64.6235 6.344C64.8228 5.89333 64.9225 5.421 64.9225 4.927C64.9225 4.44167 64.8228 3.978 64.6235 3.536C64.4328 3.08533 64.1425 2.717 63.7525 2.431C63.3712 2.145 62.8988 2.002 62.3355 2.002C61.7635 2.002 61.2825 2.145 60.8925 2.431C60.5112 2.717 60.2252 3.08533 60.0345 3.536C59.8438 3.978 59.7485 4.44167 59.7485 4.927C59.7485 5.421 59.8438 5.89333 60.0345 6.344C60.2252 6.786 60.5112 7.15 60.8925 7.436C61.2825 7.722 61.7635 7.865 62.3355 7.865Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M49.5332 9.74988V0.129883H56.3322V2.07988H51.7822V3.93888H55.7472V5.79788H51.7822V7.79988H56.3972V9.74988H49.5332Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M39.9102 9.74988V0.129883H42.1592V3.86088H45.6172V0.129883H47.8662V9.74988H45.6172V5.78488H42.1592V9.74988H39.9102Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M33.4069 9.74988V2.07988H30.4819V0.129883H38.5939V2.07988H35.6689V9.74988H33.4069Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M19.1279 9.74988V0.129883H22.1699L24.1589 4.80988L26.2259 0.129883H29.1639V9.74988H26.9409V3.60088L25.1859 7.56588H23.1059L21.3509 3.57488V9.74988H19.1279Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M10.6855 9.74988V0.129883H17.4845V2.07988H12.9345V3.93888H16.8995V5.79788H12.9345V7.79988H17.5495V9.74988H10.6855Z",
                            fill: "#0F0D72"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M4.914 9.88C4.09933 9.88 3.38433 9.74133 2.769 9.464C2.15367 9.18667 1.638 8.814 1.222 8.346C0.814667 7.86933 0.507 7.34067 0.299 6.76C0.0996666 6.17067 0 5.56833 0 4.953C0 4.33767 0.104 3.73533 0.312 3.146C0.52 2.55667 0.827667 2.028 1.235 1.56C1.651 1.08333 2.171 0.706334 2.795 0.429001C3.419 0.143 4.147 0 4.979 0C5.63767 0 6.201 0.0823336 6.669 0.247001C7.137 0.411667 7.527 0.624 7.839 0.884C8.15967 1.144 8.41533 1.42133 8.606 1.716C8.80533 2.002 8.95267 2.275 9.048 2.535C9.152 2.78633 9.217 2.99433 9.243 3.159C9.27767 3.32367 9.295 3.406 9.295 3.406H7.059C7.059 3.406 7.033 3.33667 6.981 3.198C6.93767 3.05067 6.84233 2.88167 6.695 2.691C6.55633 2.50033 6.34833 2.33567 6.071 2.197C5.79367 2.04967 5.42967 1.976 4.979 1.976C4.38967 1.976 3.89567 2.119 3.497 2.405C3.107 2.691 2.81233 3.05933 2.613 3.51C2.41367 3.96067 2.314 4.42867 2.314 4.914C2.314 5.41667 2.41367 5.89767 2.613 6.357C2.821 6.80767 3.12433 7.18033 3.523 7.475C3.92167 7.76967 4.41567 7.917 5.005 7.917C5.629 7.917 6.123 7.76533 6.487 7.462C6.85967 7.15867 7.08933 6.75567 7.176 6.253H4.797V4.498H9.399V5.265C9.399 6.279 9.204 7.12833 8.814 7.813C8.43267 8.49767 7.904 9.01333 7.228 9.36C6.552 9.70667 5.78067 9.88 4.914 9.88Z",
                            fill: "#0F0D72"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: " tw-flex tw-flex-row tw-items-center tw-gap-1 tw-relative  tw-pt-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-col tw-items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-justify-start tw-text-zinc-600 tw-text-xs tw-font-medium tw-leading-4", children: "3D Preview Mode · Sample Rendering" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    width: "16",
                    height: "10",
                    viewBox: "0 0 16 10",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: "tw-opacity-0",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 0L0 10H16L8 0Z", fill: "#7F5AF0" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "svg",
                  {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 14 14",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: "tw-cursor-pointer",
                    onClick: () => setOpenMailContact(true),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M12.3957 6.99984C12.3957 4.03313 9.96655 1.604 6.99984 1.604C4.03313 1.604 1.604 4.03313 1.604 6.99984C1.604 9.96655 4.03313 12.3957 6.99984 12.3957C9.96655 12.3957 12.3957 9.96655 12.3957 6.99984ZM13.2707 6.99984C13.2707 10.4498 10.4498 13.2707 6.99984 13.2707C3.54988 13.2707 0.729004 10.4498 0.729004 6.99984C0.729004 3.54988 3.54988 0.729004 6.99984 0.729004C10.4498 0.729004 13.2707 3.54988 13.2707 6.99984Z",
                          fill: "#7F5AF0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M6.5625 9.33317V6.4165C6.5625 6.17488 6.75838 5.979 7 5.979C7.24162 5.979 7.4375 6.17488 7.4375 6.4165V9.33317C7.4375 9.5748 7.24162 9.77067 7 9.77067C6.75838 9.77067 6.5625 9.5748 6.5625 9.33317Z",
                          fill: "#7F5AF0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M7.00203 4.0835L7.06185 4.08634C7.35598 4.11624 7.58537 4.36481 7.58537 4.66683C7.58537 4.96885 7.35598 5.21742 7.06185 5.24731L7.00203 5.25016H6.99691C6.67474 5.25016 6.41357 4.989 6.41357 4.66683C6.41357 4.34466 6.67474 4.0835 6.99691 4.0835H7.00203Z",
                          fill: "#7F5AF0"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    width: "16",
                    height: "10",
                    viewBox: "0 0 16 10",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    style: {
                      opacity: openMailContact ? 1 : 0,
                      pointerEvents: openMailContact ? "auto" : "none",
                      transition: "all 0.3s ease",
                      visibility: openMailContact ? "visible" : "hidden"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 0L0 10H16L8 0Z", fill: "#7F5AF0" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ContactEmailPopup,
                {
                  open: openMailContact,
                  onClose: () => setOpenMailContact(false),
                  openCloserLookPopup: () => openCloserLookPopup(),
                  openContactPopup: () => openContactPopup(),
                  top: "tw-top-[34px]",
                  disableRendering: true
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "tw-absolute tw-top-5 tw-right-5 tw-h-6 tw-w-6 tw-cursor-pointer tw-z-10",
              onClick: () => handleClose(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M16.7729 15.7124C17.0658 16.0053 17.0658 16.4802 16.7729 16.773C16.48 17.0659 16.0052 17.0659 15.7123 16.773L7.22699 8.28777C6.9341 7.99487 6.9341 7.52 7.22699 7.22711C7.51989 6.93421 7.99476 6.93421 8.28765 7.22711L16.7729 15.7124Z",
                        fill: "url(#paint0_linear_1651_15754)"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M7.22706 15.7124L15.7123 7.22711C16.0052 6.93421 16.4801 6.93421 16.773 7.22711C17.0659 7.52 17.0659 7.99487 16.773 8.28777L8.28772 16.773C7.99483 17.0659 7.51996 17.0659 7.22706 16.773C6.93417 16.4802 6.93417 16.0053 7.22706 15.7124Z",
                        fill: "url(#paint1_linear_1651_15754)"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "linearGradient",
                        {
                          id: "paint0_linear_1651_15754",
                          x1: "4.59656",
                          y1: "4.59667",
                          x2: "19.0109",
                          y2: "19.011",
                          gradientUnits: "userSpaceOnUse",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "linearGradient",
                        {
                          id: "paint1_linear_1651_15754",
                          x1: "11.1774",
                          y1: "11.1775",
                          x2: "12.779",
                          y2: "12.7791",
                          gradientUnits: "userSpaceOnUse",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { "stop-color": "#0F0D72" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", "stop-color": "#7F5AF0" })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-flex-1 tw-w-full tw-flex tw-flex-col tw-gap-4 tw-p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-relative tw-flex-1 tw-w-full tw-h-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThreeDErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Ring3DShow,
            {
              material: materialState,
              shape: shapeState,
              middleStoneSize: caratState || middleStoneSize,
              modelNumber,
              modelUrl
            }
          ) }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-absolute tw-flex tw-items-center tw-justify-center tw-gap-4 tw-z-10 tw-bottom-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-1 tw-items-center tw-justify-start tw-gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-text-xs tw-font-medium tw-leading-4 tw-text-neutral-400", children: "Model:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ModelSelectReview,
                {
                  chooseModel: (v) => setModelNumber(v),
                  model: modelNumber
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-1 tw-items-center tw-justify-start tw-gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-text-xs tw-font-medium tw-leading-4 tw-text-neutral-400", children: "Metal:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ColorReviewSelect,
                {
                  chooseMaterial: (v) => setMaterialState(v),
                  material: materialState
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-flex-1 tw-items-center tw-justify-start tw-gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-text-xs tw-font-medium tw-leading-4 tw-text-neutral-400", children: "Diamond:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShapeReviewSelect,
                {
                  changeShape: (shape2) => setShapeState(shape2),
                  currentShape: shapeState,
                  modelNumber
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-items-center tw-justify-start tw-gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tw-text-xs tw-font-medium tw-leading-4 tw-text-neutral-400", children: "Carat:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CaratReviewSelect,
                {
                  carat: caratState,
                  options: carats,
                  onSelect: (carat) => setCaratState(carat)
                }
              )
            ] })
          ] })
        ] })
      }
    )
  );
};
export {
  ThreeDModelDialog
};
