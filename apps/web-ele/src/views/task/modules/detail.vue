<script lang="ts" setup>
import type { TaskRecord } from '../data';

import { computed, ref } from 'vue';

import { useVbenDrawer, VbenDescriptions } from '@vben/common-ui';
import { ElStep, ElSteps } from 'element-plus';

import { $t } from '#/locales';

import { useDescriptionItems } from '../data';

const detailData = ref<TaskRecord>();

const items = computed(() => useDescriptionItems(detailData.value));

const processSteps = computed(() => {
  return [
    { description: '14:02', title: '已创建' },
    { description: '14:05', title: '已审核' },
    { description: '14:12', title: '已配货' },
    { description: '14:18', title: '装载中' },
    { description: '—', title: '运输中' },
    { description: '—', title: '卸载中' },
    { description: '—', title: '已完成' },
  ];
});

const processActive = computed(() => {
  const status = detailData.value?.status ?? 1;

  if (status === 2) return processSteps.value.length;
  return 5;
});

const processStatus = computed(() => {
  return detailData.value?.status === 3 ? 'error' : 'process';
});

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      detailData.value = drawerApi.getData<TaskRecord>();
    }
  },
});
</script>

<template>
  <Drawer :footer="false" :title="$t('common.detail')">
    <div class="task-detail">
      <section class="process-card">
        <div class="process-header">
          <span class="process-title">任务流程链</span>
          <span class="process-subtitle">{{ detailData?.taskNo }}</span>
        </div>
        <ElSteps :active="processActive" align-center :process-status="processStatus">
          <ElStep
            v-for="step in processSteps"
            :key="step.title"
            :description="step.description"
            :title="step.title"
          />
        </ElSteps>
      </section>

      <VbenDescriptions bordered :column="1" :items="items" />
    </div>
  </Drawer>
</template>

<style scoped>
.task-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.process-card {
  border: 1px solid hsl(var(--border));
  border-radius: 8px;
  padding: 14px 16px 16px;
}

.process-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.process-title {
  font-size: 15px;
  font-weight: 600;
}

.process-subtitle {
  color: hsl(var(--muted-foreground));
  font-size: 12px;
}
</style>
