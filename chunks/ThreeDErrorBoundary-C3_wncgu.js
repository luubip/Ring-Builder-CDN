import { r as reactExports, j as jsxRuntimeExports } from "./vendor-C3P1O1B8.js";
import { d as assetRegistry, g as getAssetUrl, A as ASSETS } from "../app.js";
import { f as useGLTF, g as useLoader, R as RGBELoader, E as EXRLoader, h as EquirectangularReflectionMapping, T as TextureLoader, i as RepeatWrapping, S as SRGBColorSpace, N as NoColorSpace, B as Box3, V as Vector3, M as MeshRefractionMaterial, F as FrontSide, D as DoubleSide, j as Vector2, k as RGBELoader$1, b as useFrame } from "./vendor-three-wt2jNSuo.js";
const materialProperties = {
  whiteGold: {
    label: "White Gold",
    image: void 0,
    envMapIntensity: 0.5,
    key: "WG",
    color: "white",
    emissive: "#000000"
    // tắt phát sáng
  },
  yellowGold: {
    label: "Yellow Gold",
    image: void 0,
    key: "YG",
    // color: "#f2d48e",
    color: "#f2d48e",
    envMapIntensity: 0.8,
    // tăng phản chiếu để có highlight mạnh
    emissive: "#000000"
    // không cho tự phát sáng
  },
  roseGold: {
    label: "Rose Gold",
    image: void 0,
    key: "RG",
    envMapIntensity: 0.74,
    // tăng phản chiếu để có highlight mạnh
    color: "#E0B2AC",
    emissive: "#000000"
  },
  platinum: {
    label: "Platinum",
    image: void 0,
    envMapIntensity: 0.6,
    // tăng phản chiếu để có highlight mạnh
    color: "#fff",
    key: "PT",
    emissive: "#000000"
  }
};
const findMaterialProperties = (material) => {
  const mat = material.toLowerCase();
  if (mat.includes("gold")) {
    if (mat.includes("white")) {
      return materialProperties.whiteGold;
    } else if (mat.includes("rose")) {
      return materialProperties.roseGold;
    } else {
      return materialProperties.yellowGold;
    }
  }
  if (mat.includes("platinum")) {
    return materialProperties.platinum;
  }
  return materialProperties.whiteGold;
};
function useAssetRegistryReady() {
  const [ready, setReady] = reactExports.useState(() => assetRegistry.isReady());
  reactExports.useEffect(() => {
    if (ready) return;
    let cancelled = false;
    void assetRegistry.init().finally(() => {
      if (!cancelled) setReady(assetRegistry.isReady());
    });
    return () => {
      cancelled = true;
    };
  }, [ready]);
  return ready;
}
const materialProperties2 = {
  WG: {
    label: "White Gold",
    color: "white",
    color2: "#ffffff",
    roughness: 0.28,
    metalness: 1,
    envMapIntensity: 0.7
  },
  YG: {
    label: "Yellow Gold",
    color: "#fcdb8e",
    color2: "#ebcc89",
    roughness: 0.08,
    metalness: 1,
    envMapIntensity: 0.7
  },
  RG: {
    label: "Rose Gold",
    color: "#cd9589",
    color2: "#cd9589",
    roughness: 0.18,
    metalness: 1,
    envMapIntensity: 1.3
  },
  PT: {
    label: "Platinum",
    color: "#ffffff",
    color2: "#ffffff",
    roughness: 0.28,
    metalness: 1,
    envMapIntensity: 0.7
  }
};
const validNodeName = (name, carat, modelNumber) => {
  if (modelNumber === 1) {
    return true;
  }
  if (modelNumber === 7 && carat === "1.5CT" && name === "Setting") {
    return true;
  }
  return name.includes(carat.replace(".", "").replace("CT", ""));
};
const MODEL_VIEW_OVERRIDES = {
  // ví dụ:
  // 2: { rotation: [0, Math.PI / 2, 0] },
  // 5: { rotation: [0, Math.PI, 0], extraYOffset: 0.01 },
};
function multiplyScale(scale, multiplier) {
  if (Array.isArray(scale)) {
    return [
      scale[0] * multiplier,
      scale[1] * multiplier,
      scale[2] * multiplier
    ];
  }
  return (scale ?? 1) * multiplier;
}
function RingOBJModel(props) {
  const {
    scale,
    glbModelSrc,
    metal,
    reflection = false,
    selectedCarat,
    modelNumber
  } = props;
  const { nodes } = useGLTF(glbModelSrc);
  const anchorRef = reactExports.useRef(null);
  const pivotRef = reactExports.useRef(null);
  const contentRef = reactExports.useRef(null);
  const [normalizedOffset, setNormalizedOffset] = reactExports.useState([0, 0, 0]);
  const [groundLift, setGroundLift] = reactExports.useState(0);
  const materialProperty = materialProperties2[metal.key] || materialProperties2["WG"];
  const metalEnvMap = useLoader(RGBELoader, getAssetUrl(ASSETS.HDR.METAL_ENV));
  const diamondTexture = useLoader(
    EXRLoader,
    getAssetUrl(ASSETS.HDR.GEM_ENV_EXR)
  );
  metalEnvMap.mapping = EquirectangularReflectionMapping;
  diamondTexture.mapping = EquirectangularReflectionMapping;
  const metalnessMap = useLoader(
    TextureLoader,
    getAssetUrl(ASSETS.TEXTURES.GOLD_METALNESS)
  );
  const roughnessMap = useLoader(
    TextureLoader,
    getAssetUrl(ASSETS.TEXTURES.GOLD_ROUGHNESS)
  );
  const normalMap = useLoader(
    TextureLoader,
    getAssetUrl(ASSETS.TEXTURES.GOLD_NORMAL)
  );
  const aoMap = useLoader(
    TextureLoader,
    getAssetUrl(ASSETS.TEXTURES.GOLD_AO)
  );
  const colorMap = useLoader(TextureLoader, metal.colorMap);
  [colorMap, metalnessMap, roughnessMap, normalMap, aoMap].filter(Boolean).forEach((t) => {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = 8;
  });
  if (colorMap) {
    colorMap.colorSpace = SRGBColorSpace;
  }
  [metalnessMap, roughnessMap, normalMap, aoMap].forEach((t) => {
    if (t) {
      t.colorSpace = NoColorSpace;
    }
  });
  const visibleMeshes = reactExports.useMemo(() => {
    return Object.keys(nodes).map((key) => nodes[key]).filter(
      (node) => node.isMesh && validNodeName(
        node.name,
        selectedCarat || "",
        modelNumber
      )
    );
  }, [nodes, selectedCarat, modelNumber]);
  reactExports.useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    content.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(content);
    if (bounds.isEmpty()) {
      setNormalizedOffset([0, 0, 0]);
      setGroundLift(0);
      return;
    }
    const center = new Vector3();
    bounds.getCenter(center);
    const offset = [-center.x, -center.y, -center.z];
    const lift = center.y - bounds.min.y;
    setNormalizedOffset(offset);
    setGroundLift(Number.isFinite(lift) ? lift : 0);
  }, [glbModelSrc, visibleMeshes.length]);
  const modelOverride = MODEL_VIEW_OVERRIDES[modelNumber];
  const finalRotation = modelOverride?.rotation ?? [0, 0, 0];
  const finalScale = multiplyScale(scale, modelOverride?.scaleMultiplier ?? 1);
  const finalGroundLift = groundLift + (modelOverride?.extraYOffset ?? 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: anchorRef, position: [0, finalGroundLift, 0], dispose: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: pivotRef, rotation: finalRotation, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: contentRef, position: normalizedOffset, scale: finalScale, children: visibleMeshes.map((m) => {
    const meshKey = m.name || m.uuid;
    const position = m.position.toArray();
    const rotation = [m.rotation.x, m.rotation.y, m.rotation.z];
    const scaleVec = m.scale.toArray();
    const name = m.name.toLowerCase();
    const materialName = (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      m.material?.name ? (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        String(m.material.name).toLowerCase()
      ) : ""
    );
    const isDiamond = name.includes("diamond") || name.includes("gem") || name.includes("stone") || name.includes("center") || materialName.includes("diamond") || materialName.includes("gem") || materialName.includes("stone") || materialName.includes("center");
    if (isDiamond) {
      if (reflection) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "mesh",
        {
          castShadow: false,
          receiveShadow: true,
          geometry: m.geometry,
          position,
          rotation,
          scale: scaleVec,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MeshRefractionMaterial,
            {
              envMap: diamondTexture,
              opacity: 0.9,
              color: 16777215,
              bounces: 4,
              side: FrontSide,
              ior: name.includes("diamond") ? 2.4 : 2.38,
              toneMapped: false
            }
          )
        },
        `diamond-${meshKey}`
      );
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        castShadow: !reflection,
        receiveShadow: !reflection,
        geometry: m.geometry,
        position,
        rotation,
        scale: scaleVec,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshPhysicalMaterial",
          {
            envMap: metalEnvMap,
            normalScale: new Vector2(0.25, 0.25),
            toneMapped: true,
            opacity: 1,
            envMapIntensity: materialProperty.envMapIntensity,
            metalnessMap,
            roughnessMap,
            normalMap,
            aoMap,
            anisotropy: 0,
            anisotropyRotation: 0,
            attenuationColor: 16777215,
            attenuationDistance: 0,
            clearcoat: 0,
            clearcoatRoughness: 0,
            color: materialProperty.color2,
            colorWrite: true,
            depthFunc: 3,
            depthTest: true,
            depthWrite: true,
            emissive: 0,
            fog: false,
            iridescence: 0,
            iridescenceIOR: 1.3,
            iridescenceThicknessRange: [100, 400],
            metalness: materialProperty.metalness,
            roughness: materialProperty.roughness,
            sheen: 0,
            sheenColor: 0,
            sheenRoughness: 1,
            side: DoubleSide,
            specularColor: 16777215,
            specularIntensity: 1,
            stencilFail: 7680,
            stencilFunc: 519,
            stencilFuncMask: 255,
            stencilRef: 0,
            stencilWrite: false,
            stencilWriteMask: 255,
            stencilZPass: 7680,
            thickness: 0,
            transmission: 0,
            transparent: reflection
          }
        )
      },
      `ring-${meshKey}`
    );
  }) }) }) });
}
const ModelWrapper = (props) => {
  const { glbModelSrc, material, selectedCarat, modelNumber } = props;
  const autoRotateRef = reactExports.useRef(null);
  const baseMaterial = findMaterialProperties(material);
  const [debugColor, setDebugColor] = reactExports.useState(baseMaterial.color);
  const [debugEnvMapIntensity, setDebugEnvMapIntensity] = reactExports.useState(
    baseMaterial.envMapIntensity ?? 0.7
  );
  reactExports.useEffect(() => {
    const m = findMaterialProperties(material);
    setDebugColor(m.color);
    setDebugEnvMapIntensity(m.envMapIntensity ?? 0.7);
  }, [material]);
  const envTexture = useLoader(
    RGBELoader$1,
    getAssetUrl(ASSETS.HDR.METAL_GEM_ENV)
  );
  envTexture.mapping = EquirectangularReflectionMapping;
  const materialProperty = findMaterialProperties(material);
  const appliedColor = debugColor ?? materialProperty.color;
  const baseEnvMapIntensity = debugEnvMapIntensity ?? materialProperty.envMapIntensity;
  const envMapIntensity = Math.min(baseEnvMapIntensity * 1.6, 2);
  const colorMap = materialProperty.image ?? getAssetUrl(ASSETS.TEXTURES.GOLD_COLOR);
  useFrame(({ clock }) => {
    const group = autoRotateRef.current;
    if (!group) return;
    group.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.15;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("group", { dispose: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: autoRotateRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      RingOBJModel,
      {
        scale: 0.092,
        glbModelSrc,
        metal: {
          colorMap,
          color: appliedColor,
          envMapIntensity,
          key: materialProperty.key
        },
        selectedCarat,
        modelNumber
      },
      glbModelSrc
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        receiveShadow: true,
        rotation: [-Math.PI / 2, 0, 0],
        position: [0, -1e-3, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [200, 200] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("shadowMaterial", { opacity: 0.12 })
        ]
      }
    )
  ] });
};
class ThreeDErrorBoundary extends reactExports.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.warn("[RingBuilder] 3D preview failed to load:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tw-flex tw-h-full tw-min-h-[240px] tw-w-full tw-flex-col tw-items-center tw-justify-center tw-gap-2 tw-bg-gray-50 tw-p-6 tw-text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-sm tw-font-medium tw-text-gray-600", children: "3D preview isn't available right now" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tw-text-xs tw-text-gray-400", children: "Other product details are unaffected." })
      ] });
    }
    return this.props.children;
  }
}
export {
  ModelWrapper as M,
  ThreeDErrorBoundary as T,
  findMaterialProperties as f,
  useAssetRegistryReady as u
};
