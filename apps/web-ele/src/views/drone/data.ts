import type { DescriptionsItemType } from '@vben/common-ui';
import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

import { $t } from '#/locales';

import {
  droneIdOptions,
  ensureResourceOptions,
  platformIdOptions,
} from '../_shared/resource-options';

export interface DroneRecord {
  battery?: number;
  droneId?: string;
  id?: string;
  name?: string;
  platformId?: string;
  status?: number;
}

void ensureResourceOptions();

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.drone.name'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: [
          { label: $t('common.enabled'), value: 1 },
          { label: $t('common.disabled'), value: 0 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: $t('system.drone.status'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
      },
      fieldName: 'platformId',
      label: $t('system.drone.platformId'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: droneIdOptions,
      },
      fieldName: 'droneId',
      label: $t('system.drone.droneId'),
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        max: 100,
        min: 0,
      },
      defaultValue: 100,
      fieldName: 'battery',
      label: $t('system.drone.battery'),
      rules: 'required',
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.drone.name'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
      },
      fieldName: 'platformId',
      label: $t('system.drone.platformId'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: droneIdOptions,
      },
      fieldName: 'droneId',
      label: $t('system.drone.droneId'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: [
          { label: $t('common.enabled'), value: 1 },
          { label: $t('common.disabled'), value: 0 },
        ],
      },
      fieldName: 'status',
      label: $t('system.drone.status'),
    },
  ];
}

export function useDescriptionItems(row?: DroneRecord): DescriptionsItemType[] {
  return [
    { label: $t('system.drone.name'), content: row?.name },
    { label: $t('system.drone.status'), content: row?.status },
    { label: $t('system.drone.platformId'), content: row?.platformId },
    { label: $t('system.drone.droneId'), content: row?.droneId },
    { label: $t('system.drone.battery'), content: row?.battery },
  ];
}

export function useColumns<T = DroneRecord>(
  _onStatusChange?: (
    newStatus: any,
    row: T,
  ) => PromiseLike<boolean | undefined>,
): VxeTableGridColumns {
  return [
    {
      field: 'name',
      title: $t('system.drone.name'),
      minWidth: 220,
    },
    {
      field: 'status',
      title: $t('system.drone.status'),
      width: 100,
    },
    {
      field: 'platformId',
      title: $t('system.drone.platformId'),
      minWidth: 180,
    },
    {
      field: 'droneId',
      title: $t('system.drone.droneId'),
      minWidth: 180,
    },
    {
      field: 'battery',
      title: $t('system.drone.battery'),
      width: 100,
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: $t('system.drone.operation'),
      width: 180,
    },
  ];
}
