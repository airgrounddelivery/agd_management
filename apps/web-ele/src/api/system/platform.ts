import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemPlatformApi {
  export interface SystemPlatform {
    color?: string;
    id: string;
    last?: string;
    name?: string;
    platformId?: string;
    rain?: string;
    safety?: number[];
    status?: string;
    temp?: string;
    turnover?: string;
    type?: string;
    wind?: string;
    x?: number;
    y?: number;
  }

  export interface SystemPlatformListResult {
    items: SystemPlatform[];
    total: number;
  }
}

function getPlatformList(params: Recordable<any> = {}) {
  return requestClient.get<SystemPlatformApi.SystemPlatformListResult>(
    `${taskServerURL}/platform/list`,
    { params },
  );
}

function createPlatform(data: Omit<SystemPlatformApi.SystemPlatform, 'id'>) {
  return requestClient.post(`${taskServerURL}/platform`, data);
}

function updatePlatform(
  id: string,
  data: Omit<SystemPlatformApi.SystemPlatform, 'id'>,
) {
  return requestClient.put(`${taskServerURL}/platform/${id}`, data);
}

function deletePlatform(id: string) {
  return requestClient.delete(`${taskServerURL}/platform/${id}`);
}

export { createPlatform, deletePlatform, getPlatformList, updatePlatform };
