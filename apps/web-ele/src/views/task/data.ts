import type { DescriptionsItemType } from '@vben/common-ui';
import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

import { $t } from '#/locales';

import {
  droneIdOptions,
  ensureResourceOptions,
  getFirstOption,
  getSecondOption,
  platformIdOptions,
  robotIdOptions,
} from '../_shared/resource-options';

export interface TaskRecord {
  cargoType?: string;
  cargoWeight?: number;
  device?: string;
  endPoint?: string;
  id?: string;
  rDevice?: string;
  route?: string;
  startPoint?: string;
  status?: number;
  taskNo?: string;
  uDevice?: string;
}

void ensureResourceOptions();

const taskStatusOptions = [
  { label: $t('system.task.statusTransporting'), value: 1 },
  { label: $t('system.task.statusCompleted'), value: 2 },
  { label: $t('system.task.statusAbnormal'), value: 3 },
];

function getOppositePoint(point?: string) {
  return (
    platformIdOptions.find((item) => item.value !== point)?.value ??
    getFirstOption(platformIdOptions)
  );
}

function getTaskStatusLabel(status?: number) {
  return taskStatusOptions.find((item) => item.value === status)?.label ?? '';
}

export function getDefaultTaskResourceValues() {
  return {
    endPoint: getSecondOption(platformIdOptions),
    rDevice: getFirstOption(robotIdOptions),
    startPoint: getFirstOption(platformIdOptions),
    uDevice: getFirstOption(droneIdOptions),
  };
}

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'cargoType',
      label: $t('system.task.cargoType'),
      rules: 'required',
    },
    {
      component: 'InputNumber',
      fieldName: 'cargoWeight',
      label: $t('system.task.cargoWeight'),
      rules: 'required',
      suffix: 'kg',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: false,
        options: droneIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      defaultValue: getFirstOption(droneIdOptions),
      fieldName: 'uDevice',
      label: $t('system.task.uDevice'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: false,
        options: robotIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      defaultValue: getFirstOption(robotIdOptions),
      fieldName: 'rDevice',
      label: $t('system.task.rDevice'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: false,
        options: platformIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      defaultValue: getFirstOption(platformIdOptions),
      dependencies: {
        trigger(values, form) {
          if (!values.endPoint || values.startPoint === values.endPoint) {
            form.setValues(
              { endPoint: getOppositePoint(values.startPoint) },
              false,
            );
          }
        },
        triggerFields: ['startPoint'],
      },
      fieldName: 'startPoint',
      label: $t('system.task.startPoint'),
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: false,
        options: platformIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      defaultValue: getSecondOption(platformIdOptions),
      dependencies: {
        trigger(values, form) {
          if (!values.startPoint || values.startPoint === values.endPoint) {
            form.setValues(
              { startPoint: getOppositePoint(values.endPoint) },
              false,
            );
          }
        },
        triggerFields: ['endPoint'],
      },
      fieldName: 'endPoint',
      label: $t('system.task.endPoint'),
      rules: 'required',
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'taskNo',
      label: $t('system.task.taskNo'),
    },
    {
      component: 'Input',
      fieldName: 'cargoType',
      label: $t('system.task.cargoType'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      fieldName: 'startPoint',
      label: $t('system.task.startPoint'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: platformIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      fieldName: 'endPoint',
      label: $t('system.task.endPoint'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: droneIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      fieldName: 'uDevice',
      label: $t('system.task.uDevice'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: robotIdOptions,
        placeholder: $t('ui.placeholder.select'),
      },
      fieldName: 'rDevice',
      label: $t('system.task.rDevice'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: taskStatusOptions,
      },
      fieldName: 'status',
      label: $t('system.task.status'),
    },
  ];
}

export function useDescriptionItems(row?: TaskRecord): DescriptionsItemType[] {
  return [
    { label: $t('system.task.taskNo'), content: row?.taskNo },
    { label: $t('system.task.cargoType'), content: row?.cargoType },
    {
      label: $t('system.task.cargoWeight'),
      content:
        row?.cargoWeight === undefined || row.cargoWeight === null
          ? ''
          : `${row.cargoWeight}kg`,
    },
    { label: $t('system.task.route'), content: row?.route },
    { label: $t('system.task.device'), content: row?.device },
    { label: $t('system.task.status'), content: getTaskStatusLabel(row?.status) },
  ];
}

export function useColumns<T = TaskRecord>(
  _onStatusChange?: (
    newStatus: any,
    row: T,
  ) => PromiseLike<boolean | undefined>,
): VxeTableGridColumns {
  return [
    {
      field: 'taskNo',
      minWidth: 180,
      title: $t('system.task.taskNo'),
    },
    {
      field: 'cargoType',
      minWidth: 140,
      title: $t('system.task.cargoType'),
    },
    {
      field: 'cargoWeight',
      formatter: ({ cellValue }) =>
        cellValue === undefined || cellValue === null || cellValue === ''
          ? ''
          : `${cellValue}kg`,
      minWidth: 120,
      title: $t('system.task.cargoWeight'),
    },
    {
      field: 'route',
      minWidth: 180,
      title: $t('system.task.route'),
    },
    {
      field: 'device',
      minWidth: 140,
      title: $t('system.task.device'),
    },
    {
      field: 'status',
      formatter: ({ cellValue }) => getTaskStatusLabel(cellValue),
      title: $t('system.task.status'),
      width: 100,
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: $t('system.task.operation'),
      width: 180,
    },
  ];
}
