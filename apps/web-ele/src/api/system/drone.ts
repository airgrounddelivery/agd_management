import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemDroneApi {
  export interface SystemDrone {
    battery: number;
    droneId: string;
    id: string;
    name: string;
    platformId: string;
    status: number;
  }

  export interface SystemDroneListResult {
    items: SystemDrone[];
    total: number;
  }
}

async function getDroneList(params: Recordable<any>) {
  try {
    return await requestClient.get<SystemDroneApi.SystemDroneListResult>(
      `${taskServerURL}/drone/list`,
      { params },
    );
  } catch (error) {
    console.error('getDroneList failed:', taskServerURL, error);
    return {
      items: [],
      total: 0,
    };
  }
}

function createDrone(data: Omit<SystemDroneApi.SystemDrone, 'id'>) {
  return requestClient.post(`${taskServerURL}/drone`, data);
}

function updateDrone(id: string, data: Omit<SystemDroneApi.SystemDrone, 'id'>) {
  return requestClient.put(`${taskServerURL}/drone/${id}`, data);
}

function deleteDrone(id: string) {
  return requestClient.delete(`${taskServerURL}/drone/${id}`);
}

export { createDrone, deleteDrone, getDroneList, updateDrone };
