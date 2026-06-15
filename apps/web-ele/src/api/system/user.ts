import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemUserApi {
  export interface SystemUser {
    createTime?: string;
    deptId?: string;
    id: string;
    name: string;
    remark?: string;
    status?: number;
  }
}

function getUserList(params: Recordable<any>) {
  return requestClient.get<Array<SystemUserApi.SystemUser>>(
    '/system/user/list',
    { params },
  );
}

export { getUserList };
