<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { ElTag } from 'element-plus';

import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import {
  alertList,
  type AlertRecord,
  getLevelTagType,
  getStatusTagType,
  useColumns,
  useGridFormSchema,
} from './data';
import Details from './modules/details.vue';

const [DetailsDrawer, detailsDrawerApi] = useVbenDrawer({
  connectedComponent: Details,
  destroyOnClose: true,
});

const [Grid] = useVbenVxeGrid<AlertRecord>({
  formOptions: {
    schema: useGridFormSchema(),
    submitOnChange: true,
  },
  gridOptions: {
    columns: useColumns(),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async (_params, formValues) => {
          const items = alertList.filter((item) => {
            const keywordMatched =
              !formValues.keyword ||
              item.id.includes(formValues.keyword) ||
              item.content.includes(formValues.keyword);
            const deviceMatched =
              !formValues.device || item.device.includes(formValues.device);
            const levelMatched = !formValues.level || item.level === formValues.level;
            const statusMatched =
              !formValues.status || item.status === formValues.status;

            return (
              keywordMatched && deviceMatched && levelMatched && statusMatched
            );
          });

          return {
            items,
            total: items.length,
          };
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
  } as VxeTableGridOptions<AlertRecord>,
});

function onDetail(row: AlertRecord) {
  detailsDrawerApi.setData(row).open();
}
</script>

<template>
  <Page auto-content-height>
    <DetailsDrawer />

    <Grid :table-title="$t('system.alert.list')">
      <template #level="{ row }">
        <ElTag :type="getLevelTagType(row.level)">
          {{ row.level }} {{ row.levelName }}
        </ElTag>
      </template>

      <template #status="{ row }">
        <ElTag :type="getStatusTagType(row.status)">
          {{ row.status }}
        </ElTag>
      </template>

      <template #action="{ row }">
        <VbenTableAction
          :actions="[
            {
              text: $t('common.detail'),
              icon: 'lucide:eye',
              disabled: Boolean(row.actionText),
              onClick: () => onDetail(row),
            },
          ]"
          align="center"
        />
      </template>
    </Grid>
  </Page>
</template>
