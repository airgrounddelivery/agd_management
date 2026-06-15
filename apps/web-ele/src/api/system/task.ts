import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemTaskApi {
  export interface SystemTask {
    cargoType?: string;
    cargoWeight?: number;
    device?: string;
    endPoint?: string;
    id: string;
    rDevice?: string;
    route?: string;
    startPoint?: string;
    status?: number;
    taskNo?: string;
    uDevice?: string;
  }

  export interface SystemTaskListResult {
    items: SystemTask[];
    total: number;
  }
}

function getTaskList(params: Recordable<any>) {
  return requestClient.get<SystemTaskApi.SystemTaskListResult>(
    `${taskServerURL}/task/list`,
    { params },
  );
}

function createTask(data: Omit<SystemTaskApi.SystemTask, 'id'>) {
  return requestClient.post(`${taskServerURL}/task`, data);
}

function updateTask(id: string, data: Omit<SystemTaskApi.SystemTask, 'id'>) {
  return requestClient.put(`${taskServerURL}/task/${id}`, data);
}

function deleteTask(id: string) {
  return requestClient.delete(`${taskServerURL}/task/${id}`);
}

export { createTask, deleteTask, getTaskList, updateTask };
