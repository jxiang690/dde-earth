import { Rectangle } from "cesium";
import { LayerItem } from "dde-earth";

import { IGFSItem } from "@/utils/wind-core";

import { Field, WindLayer } from "../../WindLayer";
import { defaultRenderOptions } from "./constant";

import type { LayerManager } from "dde-earth";

export class WindLayerItem extends LayerItem<
  WindLayerItem.Data,
  WindLayerItem.Instance
> {
  defaultRenderOptions = defaultRenderOptions;

  private _show: boolean = false;

  get show() {
    return this._show;
  }

  set show(val: boolean) {
    this._show = val;
    if (this.instance) {
      if (val) {
        this.instance.addTo(this.earth.viewer);
      } else {
        this.instance.remove();
      }
    }
  }

  async _init(data: WindLayerItem.Data) {
    const options = { ...this.defaultRenderOptions, ...data.renderOptions };
    const windLayer = new WindLayer(data.url, options);
    return windLayer;
  }

  _remove() {
    if (this.instance) {
      this.instance.destroy();
      return true;
    }
    return false;
  }

  zoomTo(options: LayerItem.ZoomToOptions = {}) {
    const extent = this.instance?.field?.extent();
    if (extent) {
      this.earth.viewer.camera.flyTo({
        destination: Rectangle.fromDegrees(
          extent[0],
          extent[1],
          extent[2],
          extent[3],
        ),
        ...options,
      });
    }
  }

  async _render(options: WindLayerItem.RenderOptions) {
    this._renderOptions = {
      ...this._renderOptions,
      ...options,
    };
    if (this.instance) {
      // Re-render the wind layer
      this.instance.destroy();
      this._instance = new WindLayer(this.data.url, this._renderOptions);
      if (this._show) {
        this._instance.addTo(this.earth.viewer);
      }
    }
    return this.instance;
  }
}

export namespace WindLayerItem {
  export type Method = "wind";

  export type Data = LayerManager.BaseLayer<Method, RenderOptions> & {
    url: Field | IGFSItem[];
  };

  export type Instance = WindLayer;

  export type RenderOptions = {
    colorScale?: string[];
    frameRate?: number;
    maxAge?: number;
    globalAlpha?: number;
    velocityScale?: number;
    paths?: number;
  };
}
