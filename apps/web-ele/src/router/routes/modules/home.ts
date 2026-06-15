import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      hideInMenu: true,
      hideInTab: true,
      title: $t('page.home.title'),
    },
    name: 'Home',
    path: '/home',
    redirect: '/analytics',
  },
];

export default routes;
