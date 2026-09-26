import type { IR } from '@hey-api/openapi-ts';

import { buildDiscriminatedMembers } from './build-discriminated-members';
import type { ZodDsl, ZodPlugin, ZodResult } from './types';

type Params = {
  $: ZodDsl;
  childResults: ZodResult[];
  plugin: ZodPlugin;
  schema: IR.SchemaObject;
};

export function buildDiscriminatedArray({ $, childResults, plugin, schema }: Params) {
  const { discriminator, items } = schema;
  if (!discriminator || !Array.isArray(items)) {
    return undefined;
  }

  const result = buildDiscriminatedMembers({
    $,
    childResults,
    discriminator,
    plugin,
    schemas: items,
  });

  if (!result) {
    return undefined;
  }

  const { z } = plugin.imports;

  return $(z)
    .attr('array')
    .call(
      $(z)
        .attr('discriminatedUnion')
        .call(
          $.literal(result.discriminatorKey),
          $.array()
            .pretty()
            .elements(...result.members),
        ),
    );
}
