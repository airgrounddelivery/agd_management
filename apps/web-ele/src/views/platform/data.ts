import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

import { $t } from '#/locales';

export interface PlatformRecord {
  color?: string;
  id?: string;
  last?: string;
  name?: string;
  platformId?: string;
  rain?: string;
  safety?: number[];
  status?: string;
  temp?: string;
  turnover?: string;
  type?: string;
  wind?: string;
  x?: number;
  y?: number;
}

const statusOptions = [
  { label: $t('system.platform.statusIdle'), value: 'idle' },
  { label: $t('system.platform.statusWorking'), value: 'working' },
  { label: $t('system.platform.statusCharging'), value: 'charging' },
  { label: $t('system.platform.statusMaintenance'), value: 'maintenance' },
  { label: $t('system.platform.statusOffline'), value: 'offline' },
];

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'platformId',
      label: $t('system.platform.platformId'),
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.platform.name'),
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'type',
      label: $t('system.platform.type'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: statusOptions,
      },
      defaultValue: 'idle',
      fieldName: 'status',
      label: $t('system.platform.status'),
    },
    {
      component: 'Input',
      fieldName: 'last',
      label: $t('system.platform.last'),
    },
    {
      component: 'Input',
      fieldName: 'turnover',
      label: $t('system.platform.turnover'),
    },
    {
      component: 'Input',
      fieldName: 'wind',
      label: $t('system.platform.wind'),
    },
    {
      component: 'Input',
      fieldName: 'temp',
      label: $t('system.platform.temp'),
    },
    {
      component: 'Input',
      fieldName: 'rain',
      label: $t('system.platform.rain'),
    },
    {
      component: 'InputNumber',
      fieldName: 'x',
      label: $t('system.platform.mapX'),
    },
    {
      component: 'InputNumber',
      fieldName: 'y',
      label: $t('system.platform.mapY'),
    },
    {
      component: 'Input',
      fieldName: 'color',
      label: $t('system.platform.color'),
    },
    {
      component: 'Input',
      fieldName: 'safetyText',
      label: $t('system.platform.safety'),
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'platformId',
      label: $t('system.platform.platformId'),
    },
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.platform.name'),
    },
    {
      component: 'Input',
      fieldName: 'type',
      label: $t('system.platform.type'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: statusOptions,
      },
      fieldName: 'status',
      label: $t('system.platform.status'),
    },
  ];
}

export function useColumns(): VxeTableGridColumns {
  return [
    {
      field: 'platformId',
      minWidth: 140,
      title: $t('system.platform.platformId'),
    },
    {
      field: 'name',
      minWidth: 220,
      title: $t('system.platform.name'),
    },
    {
      field: 'type',
      minWidth: 160,
      title: $t('system.platform.type'),
    },
    {
      field: 'status',
      title: $t('system.platform.status'),
      width: 120,
    },
    {
      field: 'last',
      minWidth: 160,
      title: $t('system.platform.last'),
    },
    {
      field: 'turnover',
      minWidth: 160,
      title: $t('system.platform.turnover'),
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: $t('system.platform.operation'),
      width: 180,
    },
  ];
}
