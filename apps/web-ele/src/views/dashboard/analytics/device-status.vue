<script lang="ts" setup>
import type { TagProps } from 'element-plus';

import { computed, onMounted, ref } from 'vue';
import { useI18n } from '@vben/locales';

import {
  ElAvatar,
  ElCard,
  ElCol,
  ElProgress,
  ElRow,
  ElSpace,
  ElStatistic,
  ElTag,
} from 'element-plus';

import {
  getDroneList,
  getPlatformList,
  getRobotList,
  type SystemDroneApi,
  type SystemPlatformApi,
  type SystemRobotApi,
} from '#/api';

interface DeviceStatusItem {
  color: string;
  icon: string;
  label: string;
  progress: number;
  status: string;
  tagType: TagProps['type'];
  title: string;
  total: number;
  value: number;
}

const { locale, t } = useI18n();
const drones = ref<SystemDroneApi.SystemDrone[]>([]);
const platforms = ref<SystemPlatformApi.SystemPlatform[]>([]);
const robots = ref<SystemRobotApi.SystemRobot[]>([]);

function getProgress(value: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((value / total) * 100);
}

function isPlatformAvailable(platform: SystemPlatformApi.SystemPlatform) {
  return !['maintenance', 'offline'].includes(platform.status ?? '');
}

async function loadDeviceCounts() {
  const [droneResult, robotResult, platformResult] = await Promise.all([
    getDroneList({ page: 1, pageSize: 999 }),
    getRobotList({ page: 1, pageSize: 999 }),
    getPlatformList({ page: 1, pageSize: 999 }),
  ]);

  drones.value = droneResult.items;
  robots.value = robotResult.items;
  platforms.value = platformResult.items;
}

const deviceStatusItems = computed<DeviceStatusItem[]>(() => {
  locale.value;

  const droneTotal = drones.value.length;
  const droneOnline = drones.value.filter((item) => item.status !== 0).length;
  const robotTotal = robots.value.length;
  const robotOnline = robots.value.filter((item) => item.status !== 0).length;
  const platformTotal = platforms.value.length;
  const platformAvailable = platforms.value.filter(isPlatformAvailable).length;

  return [
    {
      color: '#409eff',
      icon: 'U',
      label: t('page.analyticsHome.onlineTotal'),
      progress: getProgress(droneOnline, droneTotal),
      status: t('page.analyticsHome.offlineDrones', {
        count: droneTotal - droneOnline,
      }),
      tagType: droneTotal === droneOnline ? 'success' : 'warning',
      title: t('page.analyticsHome.drone'),
      total: droneTotal,
      value: droneOnline,
    },
    {
      color: '#67c23a',
      icon: 'R',
      label: t('page.analyticsHome.onlineTotal'),
      progress: getProgress(robotOnline, robotTotal),
      status: t('page.analyticsHome.offlineRobots', {
        count: robotTotal - robotOnline,
      }),
      tagType: robotTotal === robotOnline ? 'success' : 'warning',
      title: t('page.analyticsHome.groundRobot'),
      total: robotTotal,
      value: robotOnline,
    },
    {
      color: '#e6a23c',
      icon: 'P',
      label: t('page.analyticsHome.availableTotal'),
      progress: getProgress(platformAvailable, platformTotal),
      status: t('page.analyticsHome.unavailablePlatforms', {
        count: platformTotal - platformAvailable,
      }),
      tagType: platformTotal === platformAvailable ? 'success' : 'warning',
      title: t('page.analyticsHome.landingPlatform'),
      total: platformTotal,
      value: platformAvailable,
    },
  ];
});

onMounted(() => {
  void loadDeviceCounts();
});
</script>

<template>
  <ElRow :gutter="16">
    <ElCol
      v-for="item in deviceStatusItems"
      :key="item.title"
      :lg="8"
      :md="8"
      :sm="24"
      :xs="24"
    >
      <ElCard class="min-h-[168px]" shadow="never">
        <ElSpace alignment="center" class="mb-4 w-full justify-between">
          <ElSpace alignment="center">
            <ElAvatar :style="{ backgroundColor: item.color }">
              {{ item.icon }}
            </ElAvatar>
            <ElStatistic :title="item.title" :value="item.value" />
          </ElSpace>

          <ElTag :type="item.tagType" effect="light">
            {{ item.status }}
          </ElTag>
        </ElSpace>

        <ElStatistic :title="item.label" :value="item.total" />

        <ElProgress
          class="mt-4"
          :color="item.color"
          :percentage="item.progress"
          :stroke-width="8"
        />
      </ElCard>
    </ElCol>
  </ElRow>
</template>