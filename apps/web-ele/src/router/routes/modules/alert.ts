import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/alert/index.vue'),
    meta: {
      icon: 'lucide:triangle-alert',
      order: 7,
      title: $t('page.alert.title'),
    },
    name: 'Alert',
    path: '/alert',
  },
];

export default routes;
