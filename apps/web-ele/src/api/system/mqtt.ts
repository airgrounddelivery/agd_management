import { requestClient } from '#/api/request';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace SystemMqttApi {
  export interface RobotTelemetry {
    battery?: number;
    robotId: string;
    speed: number;
  }

  export interface RobotTelemetryListResult {
    items: RobotTelemetry[];
  }

  export interface MqttStatus {
    connected: boolean;
    enabled: boolean;
    topic: string;
  }
}

function getMqttStatus() {
  return requestClient.get<SystemMqttApi.MqttStatus>(
    `${taskServerURL}/mqtt/status`,
  );
}

function getRobotTelemetryList() {
  return requestClient.get<SystemMqttApi.RobotTelemetryListResult>(
    `${taskServerURL}/mqtt/robot-telemetry`,
  );
}

function updateRobotTelemetry(data: Partial<SystemMqttApi.RobotTelemetry>) {
  return requestClient.post<SystemMqttApi.RobotTelemetry>(
    `${taskServerURL}/mqtt/robot-telemetry`,
    data,
  );
}

export { getMqttStatus, getRobotTelemetryList, updateRobotTelemetry };
