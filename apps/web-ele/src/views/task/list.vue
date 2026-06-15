<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { Plus } from '@vben/icons';
import { ElButton } from 'element-plus';

import { deleteTask, getTaskList } from '#/api';
import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { type TaskRecord, useColumns, useGridFormSchema } from './data';
import Detail from './modules/detail.vue';
import Form from './modules/form.vue';

const [DetailDrawer, detailDrawerApi] = useVbenDrawer({
  connectedComponent: Detail,
  destroyOnClose: true,
});

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [Grid, gridApi] = useVbenVxeGrid<TaskRecord>({
  formOptions: {
    schema: useGridFormSchema(),
    submitOnChange: true,
  },
  gridOptions: {
    columns: useColumns(onStatusChange),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          const { endPoint, rDevice, startPoint, uDevice, ...rest } =
            formValues;
          const route =
            startPoint && endPoint
              ? `${startPoint}→${endPoint}`
              : startPoint || endPoint;
          const device =
            uDevice && rDevice ? `${uDevice} / ${rDevice}` : uDevice || rDevice;

          return await getTaskList({
            page: page.currentPage,
            pageSize: page.pageSize,
            ...rest,
            ...(route ? { route } : {}),
            ...(device ? { device } : {}),
          });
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
  } as VxeTableGridOptions<TaskRecord>,
});

async function onStatusChange(_newStatus: number, _row: TaskRecord) {
  return true;
}

function onCreate() {
  formDrawerApi.setData({}).open();
}

function onDetail(row: TaskRecord) {
  detailDrawerApi.setData(row).open();
}

function onEdit(row: TaskRecord) {
  formDrawerApi.setData(row).open();
}

async function onDelete(row: TaskRecord) {
  if (row.id) {
    await deleteTask(row.id);
  }
  gridApi.query();
}

function onRefresh() {
  gridApi.query();
}
</script>

<template>
  <Page auto-content-height>
    <FormDrawer @success="onRefresh" />
    <DetailDrawer />

    <Grid :table-title="$t('system.task.list')">
      <template #toolbar-tools>
        <ElButton type="primary" @click="onCreate">
          <Plus class="size-5" />
          {{ $t('system.task.create') }}
        </ElButton>
      </template>

      <template #action="{ row }">
        <VbenTableAction
          :actions="[
            {
              text: $t('common.detail'),
              icon: 'lucide:eye',
              onClick: () => onDetail(row),
            },
            {
              text: $t('common.edit'),
              icon: 'lucide:edit',
              onClick: () => onEdit(row),
            },
          ]"
          :dropdown-actions="[
            {
              text: $t('common.delete'),
              icon: 'lucide:trash-2',
              danger: true,
              popConfirm: {
                title: $t('ui.actionMessage.deleteConfirm', [row.taskNo]),
                confirm: () => onDelete(row),
              },
            },
          ]"
          align="center"
        />
      </template>
    </Grid>
  </Page>
</template>
