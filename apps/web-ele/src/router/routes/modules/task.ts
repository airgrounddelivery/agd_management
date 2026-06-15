import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/task/list.vue'),
    meta: {
      icon: 'lucide:list-checks',
      order: 1,
      title: $t('page.task.title'),
    },
    name: 'Task',
    path: '/task',
  },
];

export default routes;
