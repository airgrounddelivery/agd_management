import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/robot/list.vue'),
    meta: {
      icon: 'mdi:robot-vacuum-variant',
      order: 2,
      title: $t('page.robot.title'),
    },
    name: 'Robot',
    path: '/robot',
  },
];

export default routes;
