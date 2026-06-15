import type { TagProps } from 'element-plus';

import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

export type AccountRole =
  | 'admin'
  | 'desens_admin'
  | 'operation_admin'
  | 'order_admin'
  | 'super_admin'
  | 'user';

export interface AccountRecord {
  avatar?: string;
  createdAt?: string;
  id: string;
  isSupervisor?: boolean;
  lastLoginAt?: string;
  nickname: string;
  phone: string;
  role: AccountRole | string;
  status: 0 | 1;
}

export const USER_STATUS_OPTIONS = [
  { label: '全部', value: undefined },
  { label: '正常', value: 1 },
  { label: '禁用', value: 0 },
];

export const USER_ROLE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '普通用户', value: 'user' },
  { label: '管理员', value: 'admin' },
  { label: '脱敏管理员', value: 'desens_admin' },
  { label: '超级管理员', value: 'super_admin' },
  { label: '订单管理员', value: 'order_admin' },
  { label: '运维管理员', value: 'operation_admin' },
];

export const USER_SUPERVISOR_FILTER_OPTIONS = [
  { label: '全部', value: '' },
  { label: '已授权', value: 'true' },
  { label: '未授权', value: 'false' },
];

export function getRoleLabel(role?: string) {
  return USER_ROLE_OPTIONS.find((item) => item.value === role)?.label ?? '-';
}

export function getStatusLabel(status?: number) {
  return USER_STATUS_OPTIONS.find((item) => item.value === status)?.label ?? '-';
}

export function getRoleTagType(role?: string): TagProps['type'] {
  if (role === 'super_admin') return 'danger';
  if (role === 'admin') return 'primary';
  if (role === 'operation_admin') return 'success';
  if (role === 'desens_admin') return 'warning';
  return 'info';
}

export function getStatusTagType(status?: number): TagProps['type'] {
  return status === 1 ? 'success' : 'danger';
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'keyword',
      label: '关键字',
    },
    {
      component: 'Input',
      fieldName: 'phone',
      label: '手机号',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: USER_STATUS_OPTIONS,
      },
      fieldName: 'status',
      label: '状态',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: USER_ROLE_OPTIONS,
      },
      fieldName: 'role',
      label: '角色',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: USER_SUPERVISOR_FILTER_OPTIONS,
      },
      fieldName: 'isSupervisor',
      label: '市场后台',
    },
  ];
}

export function useColumns(): VxeTableGridColumns {
  return [
    { field: 'id', minWidth: 160, title: '用户ID' },
    { field: 'nickname', minWidth: 150, title: '昵称' },
    { field: 'phone', minWidth: 140, title: '手机号' },
    {
      field: 'role',
      minWidth: 130,
      slots: { default: 'role' },
      title: '角色',
    },
    {
      field: 'status',
      slots: { default: 'status' },
      title: '状态',
      width: 100,
    },
    {
      field: 'isSupervisor',
      minWidth: 150,
      slots: { default: 'supervisor' },
      title: '市场后台登录',
    },
    { field: 'lastLoginAt', minWidth: 180, title: '最近登录' },
    { field: 'createdAt', minWidth: 180, title: '创建时间' },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 180,
    },
  ];
}
