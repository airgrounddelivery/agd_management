import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/platform/index.vue'),
    meta: {
      icon: 'mdi:garage',
      order: 4,
      title: $t('page.platform.title'),
    },
    name: 'Platform',
    path: '/platform',
  },
];

export default routes;
