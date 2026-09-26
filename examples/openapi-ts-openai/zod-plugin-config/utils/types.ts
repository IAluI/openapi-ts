import type { Plugins } from '@hey-api/openapi-ts';

export type ZodDsl = IntersectionResolverContext['$'];
export type ZodPlugin = IntersectionResolverContext['plugin'];
export type ZodResult = IntersectionResolverContext['childResults'][number];

type IntersectionResolverContext = Parameters<
  NonNullable<NonNullable<Plugins.Zod.Types['Types']['config']['$resolvers']>['intersection']>
>[0];
