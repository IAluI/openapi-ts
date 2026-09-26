import type { IR } from '@hey-api/openapi-ts';

import { ifAcyclic } from './if-acyclic';
import type { ZodPlugin } from './types';

type Params = {
  plugin: ZodPlugin;
  refStack: Set<string>;
  schema: IR.SchemaObject;
};

export function isObjectComposable({ plugin, refStack, schema }: Params): boolean {
  if (typeof schema.$ref === 'string') {
    const { $ref } = schema;
    return ifAcyclic(refStack, $ref, () => {
      const resolved = plugin.context.resolveIrRef<IR.SchemaObject>($ref);
      return isObjectComposable({
        plugin,
        refStack,
        schema: resolved,
      });
    });
  }
  if (schema.logicalOperator === 'or') {
    return false;
  }
  if (schema.logicalOperator === 'and' && Array.isArray(schema.items)) {
    return schema.items.every((member) => isObjectComposable({ plugin, refStack, schema: member }));
  }
  if (schema.type === 'object') {
    return true;
  }
  return false;
}
