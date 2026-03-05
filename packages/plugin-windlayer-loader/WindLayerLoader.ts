import { BasePlugin, deepMerge } from "dde-earth";

import { defaultRenderOptions } from "./constant";

import type { Earth } from "dde-earth";
import type { WindLayerItem } from "./WindLayerItem";

export class WindLayerLoader extends BasePlugin {
  readonly defaultRenderOptions: NonNullable<
    Required<WindLayerLoader.Options["defaultRenderOptions"]>
  >;

  constructor(options?: WindLayerLoader.Options) {
    super(options);
    this.defaultRenderOptions = deepMerge(
      defaultRenderOptions,
      options?.defaultRenderOptions,
    ) as any;
  }

  init(earth: Earth) {
    this._init(earth);
    this.earth.layerManager.addLoader({
      wind: async (earth: Earth, data: any) => {
        const { WindLayerItem } = await import("./WindLayerItem");
        return new WindLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions,
        });
      },
    });
    return this;
  }
}

export namespace WindLayerLoader {
  export interface Options extends BasePlugin.Options {
    defaultRenderOptions?: WindLayerItem.RenderOptions;
  }
  export interface Loaders {
    wind: (earth: Earth, data: WindLayerItem.Data) => Promise<WindLayerItem>;
  }
}
