import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/drone/list.vue'),
    meta: {
      icon: 'mdi:quadcopter',
      order: 3,
      title: $t('page.drone.title'),
    },
    name: 'Drone',
    path: '/drone',
  },
];

export default routes;
