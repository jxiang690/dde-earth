import { DefaultOptions } from "@/utils/wind-layer-core";

import type { WindLayerItem } from "./WindLayerItem";

export const defaultRenderOptions: WindLayerItem.RenderOptions = {
  ...DefaultOptions,
  particlesTextureSize: 200,
  flipY: true,
  useViewerBounds: true,
};
