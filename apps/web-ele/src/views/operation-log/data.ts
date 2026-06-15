import type { TagProps } from 'element-plus';

import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridColumns } from '#/adapter/vxe-table';

export type OperationPortal = 'management' | 'supervisor';

export interface ChangeItem {
  color?: TagProps['type'];
  label: string;
  oldValue?: string;
  value: string;
}

export interface OperationLogRecord {
  action: string;
  createdAt: string;
  description: string;
  duration: number;
  extra?: Record<string, unknown>;
  id: string;
  ip: string;
  method: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';
  module: string;
  path: string;
  portal: OperationPortal;
  requestBody?: string;
  role: string;
  statusCode: number;
  targetId?: string;
  targetType?: string;
  userAgent?: string;
  userId: string;
  userName: string;
}

export const MODULE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '用户账号管理', value: 'user' },
  { label: '任务管理', value: 'task' },
  { label: '无人机管理', value: 'drone' },
  { label: '机器人管理', value: 'robot' },
  { label: '起降平台管理', value: 'platform' },
  { label: '告警中心', value: 'alert' },
];

export const PORTAL_FILTER_OPTIONS = [
  { label: '全部', value: '' },
  { label: '运营后台', value: 'management' },
  { label: '市场后台', value: 'supervisor' },
];

export const ACTION_OPTIONS = [
  { label: '全部', value: '' },
  { label: '创建', value: 'create' },
  { label: '更新', value: 'update' },
  { label: '删除', value: 'delete' },
  { label: '启用', value: 'enable' },
  { label: '禁用', value: 'disable' },
  { label: '踢下线', value: 'kick_offline' },
  { label: '设置密码', value: 'set_password' },
  { label: '换绑手机号', value: 'change_phone' },
  { label: '执行任务', value: 'execute_task' },
  { label: '返航', value: 'return_home' },
];

const MODULE_TAG_MAP: Record<string, { label: string; type: TagProps['type'] }> =
  {
    alert: { label: '告警中心', type: 'danger' },
    drone: { label: '无人机管理', type: 'warning' },
    platform: { label: '起降平台管理', type: 'success' },
    robot: { label: '机器人管理', type: 'warning' },
    task: { label: '任务管理', type: 'primary' },
    user: { label: '用户账号管理', type: 'info' },
  };

const ACTION_TAG_MAP: Record<string, { label: string; type: TagProps['type'] }> =
  {
    change_phone: { label: '换绑手机号', type: 'warning' },
    create: { label: '创建', type: 'success' },
    delete: { label: '删除', type: 'danger' },
    disable: { label: '禁用', type: 'danger' },
    enable: { label: '启用', type: 'success' },
    execute_task: { label: '执行任务', type: 'primary' },
    kick_offline: { label: '踢下线', type: 'danger' },
    return_home: { label: '返航', type: 'warning' },
    set_password: { label: '设置密码', type: 'warning' },
    update: { label: '更新', type: 'primary' },
  };

const ROLE_LABEL_MAP: Record<string, string> = {
  admin: '管理员',
  desens_admin: '脱敏管理员',
  operation_admin: '运维管理员',
  order_admin: '订单管理员',
  super_admin: '超级管理员',
  user: '普通用户',
};

const FIELD_LABEL_MAP: Record<string, string> = {
  battery: '电量',
  command: '指令',
  newRole: '新角色',
  oldRole: '原角色',
  reason: '原因',
  role: '角色',
  route: '路线',
  status: '状态',
  taskNo: '任务编号',
};

export function getModuleTag(module: string) {
  return MODULE_TAG_MAP[module] ?? { label: module, type: 'info' };
}

export function getActionTag(action: string) {
  return ACTION_TAG_MAP[action] ?? { label: action, type: 'info' };
}

export function getPortalTag(portal: OperationPortal) {
  return portal === 'supervisor'
    ? { label: '市场后台', type: 'warning' as TagProps['type'] }
    : { label: '运营后台', type: 'primary' as TagProps['type'] };
}

export function getRoleLabel(role?: string) {
  return role ? (ROLE_LABEL_MAP[role] ?? role) : '-';
}

export function getMethodTagType(method: string): TagProps['type'] {
  if (method === 'DELETE') return 'danger';
  if (method === 'POST') return 'success';
  if (method === 'PUT' || method === 'PATCH') return 'primary';
  return 'info';
}

export function getStatusTagType(statusCode: number): TagProps['type'] {
  return statusCode >= 200 && statusCode < 300 ? 'success' : 'danger';
}

function humanizeValue(key: string, value: unknown) {
  if (value === null || value === undefined) return '-';
  if (key === 'role' || key === 'newRole' || key === 'oldRole') {
    return ROLE_LABEL_MAP[String(value)] ?? String(value);
  }
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export function parseBusinessDetail(log: OperationLogRecord): {
  extraItems: ChangeItem[];
  requestItems: ChangeItem[];
  summary: string;
} {
  const extraItems = Object.entries(log.extra ?? {}).map(([key, value]) => ({
    label: FIELD_LABEL_MAP[key] ?? key,
    value: humanizeValue(key, value),
  }));

  let requestItems: ChangeItem[] = [];
  if (log.requestBody) {
    try {
      const parsed = JSON.parse(log.requestBody) as Record<string, unknown>;
      requestItems = Object.entries(parsed)
        .filter(([key]) => !['password', 'token', 'secret'].includes(key))
        .map(([key, value]) => ({
          label: FIELD_LABEL_MAP[key] ?? key,
          value: humanizeValue(key, value),
        }));
    } catch {
      requestItems = [{ label: '请求体', value: log.requestBody }];
    }
  }

  return {
    extraItems,
    requestItems,
    summary: `${getModuleTag(log.module).label} - ${
      getActionTag(log.action).label
    }`,
  };
}

export function useColumns(): VxeTableGridColumns {
  return [
    { field: 'createdAt', minWidth: 180, title: '操作时间' },
    {
      field: 'portal',
      slots: { default: 'portal' },
      title: '操作来源',
      width: 120,
    },
    { field: 'userName', minWidth: 120, title: '操作人' },
    {
      field: 'module',
      slots: { default: 'module' },
      title: '操作模块',
      width: 140,
    },
    {
      field: 'action',
      slots: { default: 'actionType' },
      title: '操作类型',
      width: 120,
    },
    { field: 'description', minWidth: 260, title: '操作描述' },
    {
      field: 'method',
      slots: { default: 'method' },
      title: 'HTTP方法',
      width: 100,
    },
    {
      field: 'statusCode',
      slots: { default: 'statusCode' },
      title: '状态码',
      width: 100,
    },
    { field: 'ip', title: 'IP', width: 140 },
    {
      field: 'duration',
      formatter: ({ cellValue }) =>
        cellValue === undefined || cellValue === null ? '-' : `${cellValue}ms`,
      title: '耗时',
      width: 90,
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 100,
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'keyword',
      label: '关键字',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: PORTAL_FILTER_OPTIONS,
      },
      fieldName: 'portal',
      label: '操作来源',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: MODULE_OPTIONS,
      },
      fieldName: 'module',
      label: '操作模块',
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: ACTION_OPTIONS,
      },
      fieldName: 'action',
      label: '操作类型',
    },
    {
      component: 'Input',
      fieldName: 'userId',
      label: '操作人ID',
    },
    {
      component: 'Input',
      fieldName: 'targetId',
      label: '操作对象ID',
    },
    {
      component: 'DatePicker',
      componentProps: {
        endPlaceholder: '结束日期',
        rangeSeparator: '至',
        startPlaceholder: '开始日期',
        type: 'daterange',
        valueFormat: 'YYYY-MM-DD',
      },
      fieldName: 'dateRange',
      label: '操作日期',
    },
  ];
}
