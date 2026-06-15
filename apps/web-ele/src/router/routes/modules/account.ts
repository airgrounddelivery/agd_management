import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/account/list.vue'),
    meta: {
      icon: 'lucide:users',
      order: 5,
      title: $t('page.account.title'),
    },
    name: 'Account',
    path: '/account',
  },
];

export default routes;
