import type { DescriptionsItemType } from '@vben/common-ui';
import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

import { $t } from '#/locales';

import {
  ensureResourceOptions,
  platformIdOptions,
  robotIdOptions,
} from '../_shared/resource-options';

export interface RobotRecord {
  battery?: number;
  id?: string;
  name?: string;
  platformId?: string;
  robotId?: string;
  speed?: number;
  status?: number;
}

const statusOptions = [
  { label: $t('common.enabled'), value: 1 },
  { label: $t('common.disabled'), value: 0 },
];

void ensureResourceOptions();

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.robot.name'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: statusOptions,
      },
      defaultValue: 1,
      fieldName: 'status',
      label: $t('system.robot.status'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
      },
      fieldName: 'platformId',
      label: $t('system.robot.platformId'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: robotIdOptions,
      },
      fieldName: 'robotId',
      label: $t('system.robot.robotId'),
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
      label: $t('system.robot.battery'),
      rules: 'required',
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.robot.name'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
      },
      fieldName: 'platformId',
      label: $t('system.robot.platformId'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: robotIdOptions,
      },
      fieldName: 'robotId',
      label: $t('system.robot.robotId'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: statusOptions,
      },
      fieldName: 'status',
      label: $t('system.robot.status'),
    },
  ];
}

export function useDescriptionItems(row?: RobotRecord): DescriptionsItemType[] {
  return [
    { label: $t('system.robot.name'), content: row?.name },
    { label: $t('system.robot.status'), content: row?.status },
    { label: $t('system.robot.platformId'), content: row?.platformId },
    { label: $t('system.robot.robotId'), content: row?.robotId },
    { label: $t('system.robot.battery'), content: row?.battery },
    { label: $t('system.robot.speed'), content: formatSpeed(row?.speed) },
  ];
}

function formatSpeed(speed?: number) {
  return speed === undefined || speed === null ? '' : `${speed} m/s`;
}

export function useColumns<T = RobotRecord>(
  _onStatusChange?: (
    newStatus: any,
    row: T,
  ) => PromiseLike<boolean | undefined>,
): VxeTableGridColumns {
  return [
    {
      field: 'name',
      minWidth: 220,
      title: $t('system.robot.name'),
    },
    {
      field: 'status',
      title: $t('system.robot.status'),
      width: 100,
    },
    {
      field: 'platformId',
      minWidth: 180,
      title: $t('system.robot.platformId'),
    },
    {
      field: 'robotId',
      minWidth: 180,
      title: $t('system.robot.robotId'),
    },
    {
      field: 'battery',
      title: $t('system.robot.battery'),
      width: 100,
    },
    {
      field: 'speed',
      formatter: ({ cellValue }) => formatSpeed(cellValue),
      minWidth: 120,
      title: $t('system.robot.speed'),
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: $t('system.robot.operation'),
      width: 180,
    },
  ];
}
