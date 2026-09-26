import type { IR } from '@hey-api/openapi-ts';

import { isObjectComposable } from './is-object-composable';
import type { ZodPlugin } from './types';

type Params = {
  plugin: ZodPlugin;
  schemas: readonly IR.SchemaObject[];
};

export const isAllItemsComposable = ({ plugin, schemas }: Params): boolean =>
  schemas.every((schema) => isObjectComposable({ plugin, refStack: new Set(), schema }));
