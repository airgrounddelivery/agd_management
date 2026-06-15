<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { ElTag } from 'element-plus';

import { getOperationLogList, mapGridParams } from '#/api/operation-log';
import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import {
  getActionTag,
  getMethodTagType,
  getModuleTag,
  getPortalTag,
  getStatusTagType,
  type OperationLogRecord,
  useColumns,
  useGridFormSchema,
} from './data';
import Detail from './modules/detail.vue';

const [DetailDrawer, detailDrawerApi] = useVbenDrawer({
  connectedComponent: Detail,
  destroyOnClose: true,
  showCancelButton: false,
  showConfirmButton: false,
});

const [Grid] = useVbenVxeGrid<OperationLogRecord>({
  formOptions: {
    schema: useGridFormSchema(),
    submitOnChange: true,
  },
  gridOptions: {
    columns: useColumns(),
    height: 'auto',
    keepSource: true,
    pagerConfig: {
      currentPage: 1,
      enabled: true,
      pageSize: 20,
      pageSizes: [10, 20, 50, 100],
    },
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          return await getOperationLogList(mapGridParams(page, formValues));
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    toolbarConfig: {
      custom: true,
      export: false,
      refresh: true,
      search: true,
      zoom: true,
    },
  } as VxeTableGridOptions<OperationLogRecord>,
});

function onDetail(row: OperationLogRecord) {
  detailDrawerApi.setData(row).open();
}
</script>

<template>
  <Page auto-content-height>
    <DetailDrawer />

    <Grid :table-title="$t('page.operationLog.title')">
      <template #portal="{ row }">
        <ElTag :type="getPortalTag(row.portal).type">
          {{ getPortalTag(row.portal).label }}
        </ElTag>
      </template>
      <template #module="{ row }">
        <ElTag :type="getModuleTag(row.module).type">
          {{ getModuleTag(row.module).label }}
        </ElTag>
      </template>
      <template #actionType="{ row }">
        <ElTag :type="getActionTag(row.action).type">
          {{ getActionTag(row.action).label }}
        </ElTag>
      </template>
      <template #method="{ row }">
        <ElTag :type="getMethodTagType(row.method)">
          {{ row.method }}
        </ElTag>
      </template>
      <template #statusCode="{ row }">
        <ElTag :type="getStatusTagType(row.statusCode)">
          {{ row.statusCode }}
        </ElTag>
      </template>
      <template #action="{ row }">
        <VbenTableAction
          :actions="[
            {
              text: $t('common.detail'),
              icon: 'lucide:eye',
              onClick: () => onDetail(row),
            },
          ]"
          align="center"
        />
      </template>
    </Grid>
  </Page>
</template>
