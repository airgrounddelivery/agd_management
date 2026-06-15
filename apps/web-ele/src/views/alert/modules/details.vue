<script lang="ts" setup>
import type { AlertRecord } from '../data';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { ElDescriptions, ElDescriptionsItem } from 'element-plus';

const detailData = ref<AlertRecord>();

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      detailData.value = drawerApi.getData<AlertRecord>();
    }
  },
});
</script>

<template>
  <Drawer :footer="false" :title="`告警详情 ${detailData?.id ?? ''}`">
    <ElDescriptions :column="1" border>
      <ElDescriptionsItem label="级别">
        {{ detailData?.level }} {{ detailData?.levelName }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="告警内容">
        {{ detailData?.content }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="关联设备">
        {{ detailData?.device }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="时间">
        {{ detailData?.time }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="状态">
        {{ detailData?.status }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="告警时间线">
        {{ detailData?.timeline ?? detailData?.content }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="建议操作">
        {{ detailData?.suggestion ?? '—' }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="关联任务">
        {{ detailData?.relatedTask ?? '—' }}
      </ElDescriptionsItem>
      <ElDescriptionsItem label="最后心跳">
        {{ detailData?.lastHeartbeat ?? '—' }}
      </ElDescriptionsItem>
    </ElDescriptions>
  </Drawer>
</template>
