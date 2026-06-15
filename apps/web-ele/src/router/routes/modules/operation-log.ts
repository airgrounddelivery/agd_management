import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/operation-log/list.vue'),
    meta: {
      icon: 'lucide:logs',
      order: 6,
      title: $t('page.operationLog.title'),
    },
    name: 'OperationLog',
    path: '/operation-log',
  },
];

export default routes;
