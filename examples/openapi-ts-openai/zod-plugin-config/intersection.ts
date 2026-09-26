import type { Plugins } from '@hey-api/openapi-ts';

import { buildSpreadObject } from './utils/build-spread-object';
import { isAllItemsComposable } from './utils/is-all-items-composable';

export const intersection: NonNullable<
  NonNullable<Plugins.Zod.Types['Types']['config']['$resolvers']>['intersection']
> = ({ $, childResults, plugin, schemas }) => {
  if (childResults.length < 2) {
    return undefined;
  }
  if (isAllItemsComposable({ plugin, schemas })) {
    return buildSpreadObject({ $, childResults, plugin });
  }
  return undefined;
};
