import type { Plugins } from '@hey-api/openapi-ts';

import { array } from './array';
import { intersection } from './intersection';
import { string } from './string';
import { union } from './union';

export const zodPluginConfig: Plugins.Zod.Types['Types']['config'] = {
  $resolvers: {
    array,
    intersection,
    string,
    union,
  },
  name: 'zod',
};
