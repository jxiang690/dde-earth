import { LayerItem, LayerManager } from "dde-earth";

import { WindData, WindLayer, WindLayerOptions } from "@/utils/wind-layer-core";

import { defaultRenderOptions } from "./constant";

export class WindLayerItem extends LayerItem<
  WindLayerItem.Data,
  WindLayerItem.Instance
> {
  readonly defaultRenderOptions = defaultRenderOptions;

  get show() {
    return this.instance?.show ?? false;
  }

  set show(val: boolean) {
    if (this.instance) {
      this.instance.show = val;
    }
  }

  async _init(data: WindLayerItem.Data) {
    const options = { ...this.defaultRenderOptions, ...data.renderOptions };
    const windLayer = new WindLayer(this.earth.viewer, data.url, options);
    console.log(windLayer);
    return windLayer;
  }

  async _render(options: WindLayerItem.RenderOptions) {
    this.instance?.updateOptions(options);
    return this.instance;
  }

  zoomTo() {
    this.instance?.zoomTo();
  }

  _remove() {
    if (this.instance) {
      this.instance.destroy();
      return true;
    }
    return false;
  }
}

export namespace WindLayerItem {
  export type Method = "wind";

  export interface Options {
    defaultRenderOptions?: RenderOptions;
  }

  export interface Data extends LayerManager.BaseLayer<Method, RenderOptions> {
    url: WindData;
  }
  export type Instance = WindLayer;

  export type RenderOptions = WindLayerOptions;
}
