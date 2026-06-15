<script lang="ts" setup>
import type { PlatformRecord } from '../data';
import type { TagProps } from 'element-plus';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import {
  ElButton,
  ElCard,
  ElCol,
  ElDescriptions,
  ElDescriptionsItem,
  ElRow,
  ElSpace,
  ElStatistic,
  ElTable,
  ElTableColumn,
  ElTag,
  ElText,
} from 'element-plus';

const detailData = ref<PlatformRecord>();

const safetyItems = [
  { label: '电子围栏门', threshold: '关闭' },
  { label: '人体红外传感器', threshold: '无人' },
  { label: '风速', threshold: '≤ 10 m/s' },
  { label: '降雨量', threshold: '≤ 5 mm/h' },
  { label: '毫米波雷达', threshold: '无异物' },
  { label: '烟雾传感器', threshold: '无烟雾' },
  { label: '通信链路', threshold: '≤ 100ms' },
];

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      detailData.value = drawerApi.getData<PlatformRecord>();
    }
  },
});

const statusTagType = computed<TagProps['type']>(() => {
  switch (detailData.value?.status) {
    case '空闲': {
      return 'success';
    }
    case '使用中': {
      return 'warning';
    }
    case '维护中': {
      return 'info';
    }
    case '阻飞中': {
      return 'danger';
    }
    default: {
      return 'primary';
    }
  }
});

const safetyRows = computed(() => {
  const platform = detailData.value;
  const values = platform?.safety ?? [];
  const isMaintenance = platform?.status === '维护中';

  return safetyItems.map((item, index) => {
    const passed = Boolean(values[index]);

    return {
      current: getSafetyCurrentValue(index, passed, platform, isMaintenance),
      label: item.label,
      passed,
      status: passed ? '通过' : '未通过',
      threshold: isMaintenance ? '—' : item.threshold,
    };
  });
});

function getSafetyCurrentValue(
  index: number,
  passed: boolean,
  platform?: PlatformRecord,
  isMaintenance = false,
) {
  if (isMaintenance) {
    return '—';
  }

  if (index === 0) return '关闭';
  if (index === 1) return passed ? '无人' : '检测到人体';
  if (index === 2) return `${platform?.wind ?? '—'} m/s`;
  if (index === 3) return `${platform?.rain ?? '—'} mm/h`;
  if (index === 4) return '无异物';
  if (index === 5) return '正常';
  return '延迟 12ms';
}
</script>

<template>
  <Drawer
    :footer="false"
    :title="`平台详情 ${detailData?.platformId ?? ''} ${detailData?.name ?? ''}`"
  >
    <div class="flex w-full flex-col gap-4">
      <ElCard class="w-full" shadow="never">
        <template #header>
          <ElSpace class="w-full justify-between">
            <ElText tag="span">平台总状态</ElText>
            <ElTag :type="statusTagType">
              {{ detailData?.status }}
            </ElTag>
          </ElSpace>
        </template>

        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="平台编号">
            {{ detailData?.platformId }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="平台名称">
            {{ detailData?.name }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="平台类型">
            {{ detailData?.type }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="最后起降">
            {{ detailData?.last }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="周转率">
            {{ detailData?.turnover }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard class="w-full" shadow="never">
        <template #header>
          <ElText tag="span">
            安全条件清单{{ detailData?.status === '阻飞中' ? ' · 阻飞检查' : '' }}
          </ElText>
        </template>

        <ElTable :data="safetyRows" border>
          <ElTableColumn label="检查项" prop="label" min-width="150" />
          <ElTableColumn label="状态" min-width="100">
            <template #default="{ row }">
              <ElTag :type="row.passed ? 'success' : 'danger'" size="small">
                {{ row.status }}
              </ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn label="当前值" prop="current" min-width="120" />
          <ElTableColumn label="阈值" prop="threshold" min-width="120" />
        </ElTable>
      </ElCard>

      <ElCard class="w-full" shadow="never">
        <template #header>
          <ElText tag="span">气象数据</ElText>
        </template>

        <ElRow :gutter="16">
          <ElCol :span="8">
            <ElStatistic title="风速 m/s" :value="detailData?.wind ?? '—'" />
          </ElCol>
          <ElCol :span="8">
            <ElStatistic title="温度 °C" :value="detailData?.temp ?? '—'" />
          </ElCol>
          <ElCol :span="8">
            <ElStatistic title="降雨 mm/h" :value="detailData?.rain ?? '—'" />
          </ElCol>
        </ElRow>
      </ElCard>

      <ElCard class="w-full" shadow="never">
        <template #header>
          <ElText tag="span">远程操作</ElText>
        </template>

        <ElSpace wrap>
          <ElButton>开门</ElButton>
          <ElButton>关门</ElButton>
          <ElButton type="warning">急停</ElButton>
          <ElButton>复位</ElButton>
        </ElSpace>
      </ElCard>
    </div>
  </Drawer>
</template>
