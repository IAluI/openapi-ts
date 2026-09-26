import type { Plugins } from '@hey-api/openapi-ts';

import { buildDiscriminatedArray } from './utils/build-discriminated-array';
import { buildSpreadObject } from './utils/build-spread-object';
import { isAllItemsComposable } from './utils/is-all-items-composable';

export const array: NonNullable<
  NonNullable<Plugins.Zod.Types['Types']['config']['$resolvers']>['array']
> = ({ $, childResults, plugin, schema }) => {
  if (!Array.isArray(schema.items) || schema.items.length < 2) {
    return undefined;
  }
  if (schema.logicalOperator === 'or') {
    return buildDiscriminatedArray({
      $,
      childResults,
      plugin,
      schema,
    });
  }
  if (schema.logicalOperator === 'and') {
    if (isAllItemsComposable({ plugin, schemas: schema.items })) {
      return $(plugin.imports.z).attr('array').call(buildSpreadObject({ $, childResults, plugin }));
    }
  }
  return undefined;
};
