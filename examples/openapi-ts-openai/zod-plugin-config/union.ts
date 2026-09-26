import type { Plugins } from '@hey-api/openapi-ts';

import { buildDiscriminatedMembers } from './utils/build-discriminated-members';

export const union: NonNullable<
  NonNullable<Plugins.Zod.Types['Types']['config']['$resolvers']>['union']
> = ({ $, childResults, parentSchema, plugin, schemas }) => {
  const { discriminator } = parentSchema;
  if (!discriminator) {
    return undefined;
  }
  const result = buildDiscriminatedMembers({
    $,
    childResults,
    discriminator,
    plugin,
    schemas,
  });
  if (!result) {
    return undefined;
  }
  const { z } = plugin.imports;
  return $(z)
    .attr('discriminatedUnion')
    .call(
      $.literal(result.discriminatorKey),
      $.array()
        .pretty()
        .elements(...result.members),
    );
};
