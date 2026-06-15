import { reactive } from 'vue';

import {
  getDroneList,
  getPlatformList,
  getRobotList,
  type SystemDroneApi,
  type SystemPlatformApi,
  type SystemRobotApi,
} from '#/api';

interface SelectOption {
  label: string;
  value: string;
}

const pageQuery = {
  page: 1,
  pageSize: 999,
};

const platformIdOptions = reactive<SelectOption[]>([]);
const droneIdOptions = reactive<SelectOption[]>([]);
const robotIdOptions = reactive<SelectOption[]>([]);

let loadingPromise: Promise<void> | undefined;

function toOptions(values: Array<string | undefined>) {
  return [...new Set(values.filter(Boolean) as string[])]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => ({ label: value, value }));
}

function replaceOptions(target: SelectOption[], next: SelectOption[]) {
  target.splice(0, target.length, ...next);
}

async function loadResourceOptions() {
  const [platformResult, droneResult, robotResult] = await Promise.all([
    getPlatformList(pageQuery),
    getDroneList(pageQuery),
    getRobotList(pageQuery),
  ]);

  replaceOptions(
    platformIdOptions,
    toOptions(
      (platformResult.items as SystemPlatformApi.SystemPlatform[]).map(
        (item) => item.platformId,
      ),
    ),
  );
  replaceOptions(
    droneIdOptions,
    toOptions(
      (droneResult.items as SystemDroneApi.SystemDrone[]).map(
        (item) => item.droneId,
      ),
    ),
  );
  replaceOptions(
    robotIdOptions,
    toOptions(
      (robotResult.items as SystemRobotApi.SystemRobot[]).map(
        (item) => item.robotId,
      ),
    ),
  );
}

function ensureResourceOptions() {
  loadingPromise ??= loadResourceOptions().catch((error) => {
    loadingPromise = undefined;
    console.error('load resource options failed:', error);
  });
  return loadingPromise;
}

function getFirstOption(options: SelectOption[]) {
  return options[0]?.value;
}

function getSecondOption(options: SelectOption[]) {
  return options[1]?.value ?? getFirstOption(options);
}

export {
  droneIdOptions,
  ensureResourceOptions,
  getFirstOption,
  getSecondOption,
  platformIdOptions,
  robotIdOptions,
};
