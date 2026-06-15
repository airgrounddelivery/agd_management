import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemRobotApi {
  export interface SystemRobot {
    battery: number;
    id: string;
    name: string;
    platformId: string;
    robotId: string;
    status: number;
  }

  export interface SystemRobotListResult {
    items: SystemRobot[];
    total: number;
  }
}

async function getRobotList(params: Recordable<any>) {
  try {
    return await requestClient.get<SystemRobotApi.SystemRobotListResult>(
      `${taskServerURL}/robot/list`,
      { params },
    );
  } catch (error) {
    console.error('getRobotList failed:', taskServerURL, error);
    return {
      items: [],
      total: 0,
    };
  }
}

function createRobot(data: Omit<SystemRobotApi.SystemRobot, 'id'>) {
  return requestClient.post(`${taskServerURL}/robot`, data);
}

function updateRobot(id: string, data: Omit<SystemRobotApi.SystemRobot, 'id'>) {
  return requestClient.put(`${taskServerURL}/robot/${id}`, data);
}

function deleteRobot(id: string) {
  return requestClient.delete(`${taskServerURL}/robot/${id}`);
}

export { createRobot, deleteRobot, getRobotList, updateRobot };
