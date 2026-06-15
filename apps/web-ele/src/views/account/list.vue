<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { Plus } from '@vben/icons';
import { ElButton, ElTag } from 'element-plus';

import {
  deleteAccount,
  disableAccount,
  enableAccount,
  getAccountList,
} from '#/api/system/account';
import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import {
  type AccountRecord,
  getRoleLabel,
  getRoleTagType,
  getStatusLabel,
  getStatusTagType,
  useColumns,
  useGridFormSchema,
} from './data';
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

const [Grid, gridApi] = useVbenVxeGrid<AccountRecord>({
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
        query: async ({ page }, formValues) => {
          return await getAccountList({
            currentPage: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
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
  } as VxeTableGridOptions<AccountRecord>,
});

function onCreate() {
  formDrawerApi.setData({}).open();
}

function onDetail(row: AccountRecord) {
  detailDrawerApi.setData(row).open();
}

function onEdit(row: AccountRecord) {
  formDrawerApi.setData(row).open();
}

function onRefresh() {
  gridApi.query();
}

async function onToggleStatus(row: AccountRecord) {
  if (!row.id) return;
  if (row.status === 1) {
    await disableAccount(row.id);
  } else {
    await enableAccount(row.id);
  }
  gridApi.query();
}

async function onDelete(row: AccountRecord) {
  if (!row.id) return;
  await deleteAccount(row.id);
  gridApi.query();
}
</script>

<template>
  <Page auto-content-height>
    <FormDrawer @success="onRefresh" />
    <DetailDrawer @success="onRefresh" />

    <Grid :table-title="$t('page.account.title')">
      <template #toolbar-tools>
        <ElButton type="primary" @click="onCreate">
          <Plus class="size-5" />
          新增用户
        </ElButton>
      </template>

      <template #role="{ row }">
        <ElTag :type="getRoleTagType(row.role)">
          {{ getRoleLabel(row.role) }}
        </ElTag>
      </template>

      <template #status="{ row }">
        <ElTag :type="getStatusTagType(row.status)">
          {{ getStatusLabel(row.status) }}
        </ElTag>
      </template>

      <template #supervisor="{ row }">
        <ElTag :type="row.isSupervisor ? 'success' : 'info'">
          {{ row.isSupervisor ? '已授权' : '未授权' }}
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
            {
              text: $t('common.edit'),
              icon: 'lucide:edit',
              onClick: () => onEdit(row),
            },
          ]"
          :dropdown-actions="[
            {
              text: row.status === 1 ? '禁用' : '启用',
              icon: row.status === 1 ? 'lucide:user-x' : 'lucide:user-check',
              danger: row.status === 1,
              popConfirm: {
                title: `确认${row.status === 1 ? '禁用' : '启用'} ${row.nickname}？`,
                confirm: () => onToggleStatus(row),
              },
            },
            {
              text: '删除',
              icon: 'lucide:trash-2',
              danger: true,
              popConfirm: {
                title: $t('ui.actionMessage.deleteConfirm', [row.nickname]),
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
