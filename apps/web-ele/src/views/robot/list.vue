<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { Plus } from '@vben/icons';
import { ElButton } from 'element-plus';

import { deleteRobot, getRobotList, getRobotTelemetryList } from '#/api';
import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { type RobotRecord, useColumns, useGridFormSchema } from './data';
import Detail from './modules/detail.vue';
import Form from './modules/form.vue';

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [DetailDrawer, detailDrawerApi] = useVbenDrawer({
  connectedComponent: Detail,
  destroyOnClose: true,
});

const [Grid, gridApi] = useVbenVxeGrid<RobotRecord>({
  formOptions: {
    fieldMappingTime: [['createTime', ['startTime', 'endTime']]],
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
          const [robotResult, telemetryResult] = await Promise.all([
            getRobotList({
              page: page.currentPage,
              pageSize: page.pageSize,
              ...formValues,
            }),
            getRobotTelemetryList(),
          ]);
          const telemetryMap = new Map(
            telemetryResult.items.map((item) => [item.robotId, item]),
          );
          return {
            ...robotResult,
            items: robotResult.items.map((item) => {
              const telemetry = telemetryMap.get(item.robotId);
              return {
                ...item,
                battery: telemetry?.battery ?? item.battery,
                speed: telemetry?.speed,
              };
            }),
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
  } as VxeTableGridOptions<RobotRecord>,
});

async function onStatusChange(_newStatus: number, _row: RobotRecord) {
  return true;
}

function onCreate() {
  formDrawerApi.setData({}).open();
}

function onDetail(row: RobotRecord) {
  detailDrawerApi.setData(row).open();
}

function onEdit(row: RobotRecord) {
  formDrawerApi.setData(row).open();
}

async function onDelete(row: RobotRecord) {
  if (row.id) {
    await deleteRobot(row.id);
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

    <Grid :table-title="$t('system.robot.list')">
      <template #toolbar-tools>
        <ElButton type="primary" @click="onCreate">
          <Plus class="size-5" />
          {{ $t('ui.actionTitle.create', [$t('system.robot.name')]) }}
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
                title: $t('ui.actionMessage.deleteConfirm', [row.name]),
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
