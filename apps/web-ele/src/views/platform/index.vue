<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, VbenTableAction } from '@vben/common-ui';
import { Plus } from '@vben/icons';
import { ElButton } from 'element-plus';

import { deletePlatform, getPlatformList } from '#/api/system/platform';
import { $t } from '#/locales';
import { useVbenVxeGrid } from '#/adapter/vxe-table';

import { type PlatformRecord, useColumns, useGridFormSchema } from './data';
import Details from './modules/details.vue';
import Form from './modules/form.vue';
import PlatformMap from './modules/platform-map.vue';

const platformRows = ref<PlatformRecord[]>([]);

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [DetailsDrawer, detailsDrawerApi] = useVbenDrawer({
  connectedComponent: Details,
  destroyOnClose: true,
});

const [Grid, gridApi] = useVbenVxeGrid<PlatformRecord>({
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
          const result = await getPlatformList({
            page: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          });
          platformRows.value = result.items;
          return result;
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
  } as VxeTableGridOptions<PlatformRecord>,
});

function onCreate() {
  formDrawerApi.setData({}).open();
}

function onDetail(row: PlatformRecord) {
  detailsDrawerApi.setData(row).open();
}

function onEdit(row: PlatformRecord) {
  formDrawerApi.setData(row).open();
}

async function onDelete(row: PlatformRecord) {
  if (row.id) {
    await deletePlatform(row.id);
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
    <DetailsDrawer />

    <PlatformMap :platforms="platformRows" />

    <Grid :table-title="$t('system.platform.list')">
      <template #toolbar-tools>
        <ElButton type="primary" @click="onCreate">
          <Plus class="size-5" />
          {{ $t('ui.actionTitle.create', [$t('system.platform.name')]) }}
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
