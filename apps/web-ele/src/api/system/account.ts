import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemAccountApi {
  export interface Account {
    createdAt?: string;
    id: string;
    isSupervisor?: boolean;
    lastLoginAt?: string;
    nickname: string;
    phone: string;
    role: string;
    status: 0 | 1;
  }

  export interface AccountListResult {
    items: Account[];
    total: number;
  }
}

function getAccountList(params: Recordable<any> = {}) {
  return requestClient.get<SystemAccountApi.AccountListResult>(
    `${taskServerURL}/account/list`,
    { params },
  );
}

function createAccount(data: Omit<SystemAccountApi.Account, 'id'>) {
  return requestClient.post(`${taskServerURL}/account`, data);
}

function updateAccount(id: string, data: Omit<SystemAccountApi.Account, 'id'>) {
  return requestClient.put(`${taskServerURL}/account/${id}`, data);
}

function deleteAccount(id: string) {
  return requestClient.delete(`${taskServerURL}/account/${id}`);
}

function enableAccount(id: string) {
  return requestClient.put(`${taskServerURL}/account/${id}/enable`);
}

function disableAccount(id: string) {
  return requestClient.put(`${taskServerURL}/account/${id}/disable`);
}

export {
  createAccount,
  deleteAccount,
  disableAccount,
  enableAccount,
  getAccountList,
  updateAccount,
};
