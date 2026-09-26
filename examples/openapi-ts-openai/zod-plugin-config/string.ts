import type { Plugins } from '@hey-api/openapi-ts';

export const string: NonNullable<
  NonNullable<Plugins.Zod.Types['Types']['config']['$resolvers']>['string']
> = ({ $, plugin, schema }) => {
  const reg = (name: string) =>
    plugin.symbolOnce(name, {
      external: '../zod',
    });
  switch (schema.format) {
    case 'date':
      return $(reg('dateCodec')).call();
    case 'date-time':
      return $(reg('datetimeCodec')).call();
    case 'time':
      return $(reg('timeCodec')).call();
    default:
      return undefined;
  }
};
