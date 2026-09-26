import type { ZodDsl, ZodPlugin, ZodResult } from './types';

export type ZodObjectExpression = ReturnType<typeof buildSpreadObject>;

type Params = {
  $: ZodDsl;
  childResults: ZodResult[];
  plugin: ZodPlugin;
};

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function buildSpreadObject({ $, childResults, plugin }: Params) {
  const shape = $.object().pretty();
  for (const item of childResults) {
    shape.spread(item.chain.attr('shape'));
  }
  return $(plugin.imports.z).attr('object').call(shape);
}
