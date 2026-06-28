import { j as jsxRuntimeExports } from "./vendor-C3P1O1B8.js";
import { D as DiamondDetail, S as SettingDetail } from "../app.js";
import "./vendor-three-wt2jNSuo.js";
const SharedProductDialogs = ({
  state,
  onCloseDiamond,
  onCloseSetting
}) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
  state.diamond && /* @__PURE__ */ jsxRuntimeExports.jsx(
    DiamondDetail,
    {
      isOpen: state.isDiamondDialogOpen,
      onClose: onCloseDiamond,
      diamond: state.diamond
    }
  ),
  state.setting && /* @__PURE__ */ jsxRuntimeExports.jsx(
    SettingDetail,
    {
      isOpen: state.isSettingDialogOpen,
      onClose: onCloseSetting,
      setting: state.setting,
      selectedVariantId: state.variant?.id,
      selectedRingSize: state.ringSize
    }
  )
] });
export {
  SharedProductDialogs as default
};
