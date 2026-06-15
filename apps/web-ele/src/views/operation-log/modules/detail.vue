<script lang="ts" setup>
import type { OperationLogRecord } from '../data';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import {
  ElCard,
  ElDescriptions,
  ElDescriptionsItem,
  ElTag,
} from 'element-plus';

import { getOperationLogDetail } from '#/api/operation-log';

import {
  getActionTag,
  getMethodTagType,
  getModuleTag,
  getPortalTag,
  getRoleLabel,
  getStatusTagType,
  parseBusinessDetail,
} from '../data';

const logData = ref<OperationLogRecord>();
const loading = ref(false);
const showRawJson = ref(false);

const businessDetail = computed(() => {
  if (!logData.value) return null;
  return parseBusinessDetail(logData.value);
});

const [Drawer, drawerApi] = useVbenDrawer({
  async onOpenChange(isOpen) {
    if (isOpen) {
      showRawJson.value = false;
      const data = drawerApi.getData<OperationLogRecord>();
      if (data?.id) {
        loading.value = true;
        try {
          logData.value = await getOperationLogDetail(data.id);
        } finally {
          loading.value = false;
        }
      }
    } else {
      logData.value = undefined;
    }
  },
});

function formatRequestBody(body?: string) {
  if (!body) return '-';
  try {
    return JSON.stringify(JSON.parse(body), null, 2);
  } catch {
    return body;
  }
}
</script>

<template>
  <Drawer :footer="false" title="操作日志详情">
    <div v-if="loading" class="p-4 text-sm text-muted-foreground">
      加载中...
    </div>

    <div v-else-if="logData" class="flex flex-col gap-4 p-1">
      <ElCard shadow="never">
        <template #header>操作摘要</template>
        <div class="mb-3 flex flex-wrap items-center gap-2">
          <ElTag :type="getModuleTag(logData.module).type">
            {{ getModuleTag(logData.module).label }}
          </ElTag>
          <ElTag :type="getActionTag(logData.action).type">
            {{ getActionTag(logData.action).label }}
          </ElTag>
          <ElTag :type="getStatusTagType(logData.statusCode)">
            {{
              logData.statusCode >= 200 && logData.statusCode < 300
                ? '成功'
                : '失败'
            }}
          </ElTag>
        </div>
        <div class="text-base font-medium">{{ logData.description }}</div>
        <div class="mt-1 text-xs text-muted-foreground">
          {{ logData.userName }} 于 {{ logData.createdAt }} 操作
        </div>
      </ElCard>

      <ElCard shadow="never">
        <template #header>操作人信息</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="操作人">
            {{ logData.userName }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="操作来源">
            <ElTag :type="getPortalTag(logData.portal).type">
              {{ getPortalTag(logData.portal).label }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="角色">
            <ElTag type="primary">
              {{ getRoleLabel(logData.role) }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="操作人ID">
            {{ logData.userId }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard
        v-if="
          businessDetail &&
          (businessDetail.extraItems.length > 0 ||
            businessDetail.requestItems.length > 0)
        "
        shadow="never"
      >
        <template #header>业务变更明细</template>

        <div
          v-if="businessDetail.extraItems.length > 0"
          class="mb-3 rounded border border-orange-200 bg-orange-50"
        >
          <div class="border-b border-orange-200 px-3 py-2 text-xs font-medium">
            关键变更
          </div>
          <div
            v-for="(item, index) in businessDetail.extraItems"
            :key="`extra-${index}`"
            class="flex gap-3 border-b border-orange-100 px-3 py-2 text-sm last:border-b-0"
          >
            <span class="w-24 shrink-0 text-muted-foreground">
              {{ item.label }}
            </span>
            <span>{{ item.value }}</span>
          </div>
        </div>

        <div
          v-if="businessDetail.requestItems.length > 0"
          class="rounded border border-blue-200 bg-blue-50"
        >
          <div class="border-b border-blue-200 px-3 py-2 text-xs font-medium">
            提交内容
          </div>
          <div
            v-for="(item, index) in businessDetail.requestItems"
            :key="`request-${index}`"
            class="flex gap-3 border-b border-blue-100 px-3 py-2 text-sm last:border-b-0"
          >
            <span class="w-24 shrink-0 text-muted-foreground">
              {{ item.label }}
            </span>
            <span class="break-all">{{ item.value }}</span>
          </div>
        </div>
      </ElCard>

      <ElCard shadow="never">
        <template #header>操作对象</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="对象类型">
            {{ logData.targetType ?? '-' }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="对象ID">
            {{ logData.targetId ?? '-' }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard shadow="never">
        <template #header>请求信息</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="HTTP方法">
            <ElTag :type="getMethodTagType(logData.method)">
              {{ logData.method }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="响应状态">
            <ElTag :type="getStatusTagType(logData.statusCode)">
              {{ logData.statusCode }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="请求路径">
            {{ logData.path }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="客户端IP">
            {{ logData.ip }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="请求耗时">
            {{ logData.duration }}ms
          </ElDescriptionsItem>
          <ElDescriptionsItem label="User-Agent">
            {{ logData.userAgent ?? '-' }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard
        v-if="
          logData.requestBody ||
          (logData.extra && Object.keys(logData.extra).length > 0)
        "
        shadow="never"
      >
        <template #header>
          <button
            class="text-left text-sm font-medium text-primary"
            type="button"
            @click="showRawJson = !showRawJson"
          >
            原始数据 {{ showRawJson ? '收起' : '展开查看' }}
          </button>
        </template>

        <div v-if="showRawJson" class="flex flex-col gap-3">
          <div v-if="logData.requestBody">
            <div class="mb-1 text-xs font-medium text-muted-foreground">
              请求体
            </div>
            <pre
              class="max-h-60 overflow-auto rounded bg-muted p-3 text-xs"
            >{{ formatRequestBody(logData.requestBody) }}</pre>
          </div>

          <div v-if="logData.extra && Object.keys(logData.extra).length > 0">
            <div class="mb-1 text-xs font-medium text-muted-foreground">
              扩展信息
            </div>
            <pre
              class="max-h-60 overflow-auto rounded bg-muted p-3 text-xs"
            >{{ JSON.stringify(logData.extra, null, 2) }}</pre>
          </div>
        </div>
      </ElCard>
    </div>
  </Drawer>
</template>
