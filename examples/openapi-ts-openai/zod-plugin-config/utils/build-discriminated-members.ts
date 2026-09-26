import type { IR } from '@hey-api/openapi-ts';

import type { ZodObjectExpression } from './build-spread-object';
import type { ZodDsl, ZodPlugin, ZodResult } from './types';

type Params = {
  $: ZodDsl;
  childResults: ZodResult[];
  discriminator: NonNullable<IR.SchemaObject['discriminator']>;
  plugin: ZodPlugin;
  schemas: readonly IR.SchemaObject[];
};

type Result = {
  discriminatorKey: string;
  members: ZodObjectExpression[];
};

export function buildDiscriminatedMembers({
  $,
  childResults,
  discriminator,
  plugin,
  schemas,
}: Params): Result | undefined {
  const { z } = plugin.imports;
  const discriminatorKey = discriminator.propertyName;
  const { mapping } = discriminator;
  if (!mapping) {
    return undefined;
  }
  const $refToValue = new Map<string, string>();
  for (const [value, refPath] of Object.entries(mapping)) {
    $refToValue.set(refPath, value);
  }
  const members: ZodObjectExpression[] = [];
  for (let i = 0; i < schemas.length; i += 1) {
    const schema = schemas[i];
    if (!schema?.$ref) {
      continue;
    }
    const value = $refToValue.get(schema.$ref);
    if (value === undefined) {
      continue;
    }
    const childChain = childResults[i]?.chain;
    if (!childChain) {
      continue;
    }
    const shape = $.object().pretty();
    shape.spread(childChain.attr('shape'));
    shape.prop(discriminatorKey, $(z).attr('literal').call($.fromValue(value)));
    members.push($(z).attr('object').call(shape));
  }
  if (members.length < 2) {
    return undefined;
  }
  return { discriminatorKey, members };
}
