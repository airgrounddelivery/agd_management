import { defineOverridesPreferences } from '@vben/preferences';

/**
 * @description 项目配置文件
 * 只需要覆盖项目中的一部分配置，不需要的配置不用覆盖，会自动使用默认配置。
 * 更改配置后如未生效，请清空偏好缓存或重新登录。
 */
export const overridesPreferences = defineOverridesPreferences({
  app: {
    defaultHomePath: '/analytics',
    name: import.meta.env.VITE_APP_TITLE,
  },
  sidebar: {
    width: 272,
  },
});
