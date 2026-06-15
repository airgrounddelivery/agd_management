import type { VxeTableGridColumns } from '#/adapter/vxe-table';
import type { TagProps } from 'element-plus';

import type { VbenFormSchema } from '#/adapter/form';

import { $t } from '#/locales';

export interface AlertRecord {
  actionText?: string;
  content: string;
  device: string;
  id: string;
  lastHeartbeat?: string;
  level: 'P0' | 'P1' | 'P2' | 'P3';
  levelName: string;
  relatedTask?: string;
  status: '处理中' | '未处理' | '已恢复';
  suggestion?: string;
  time: string;
  timeline?: string;
}

export const alertList: AlertRecord[] = [
  {
    content: '无人机 U-07 GPS 信号丢失，触发自动悬停',
    device: 'U-07 · 秦岭航线',
    id: 'AL-001',
    lastHeartbeat: '14:28:30 · 高度120m · 电量72%',
    level: 'P0',
    levelName: '致命',
    relatedTask: 'TK-20260605-0032',
    status: '未处理',
    suggestion: '检查 GPS 模块，必要时手动返航',
    time: '14:28:15',
    timeline: '14:28:15 GPS丢失 → 14:28:16 自动悬停 → 14:28:20 备用导航启动',
  },
  {
    content: '起降平台 P-02 人体传感器触发，阻飞机制激活',
    device: 'P-02 秦岭景区',
    id: 'AL-002',
    level: 'P0',
    levelName: '致命',
    status: '处理中',
    suggestion: '围栏内检测到人体信号，确认人员撤离后复位',
    time: '14:25:42',
  },
  {
    content: '机器人 R-05 电池电量低于 20%',
    device: 'R-05',
    id: 'AL-003',
    level: 'P1',
    levelName: '严重',
    status: '处理中',
    suggestion: '调度机器人返回充电点',
    time: '14:22:08',
  },
  {
    actionText: '已归档',
    content: '平台 P-05 通信延迟升高至 85ms',
    device: 'P-05',
    id: 'AL-004',
    level: 'P2',
    levelName: '一般',
    status: '已恢复',
    suggestion: '继续观察通信链路',
    time: '14:15:30',
  },
  {
    content: '无人机 U-12 固件版本过旧，建议升级',
    device: 'U-12',
    id: 'AL-005',
    level: 'P3',
    levelName: '提示',
    status: '未处理',
    suggestion: '安排低峰时段升级固件',
    time: '13:50:00',
  },
];

const levelOptions = [
  { label: 'P0 致命', value: 'P0' },
  { label: 'P1 严重', value: 'P1' },
  { label: 'P2 一般', value: 'P2' },
  { label: 'P3 提示', value: 'P3' },
];

const statusOptions = [
  { label: '未处理', value: '未处理' },
  { label: '处理中', value: '处理中' },
  { label: '已恢复', value: '已恢复' },
];

export function getLevelTagType(level: AlertRecord['level']): TagProps['type'] {
  if (level === 'P0') return 'danger';
  if (level === 'P1') return 'warning';
  if (level === 'P2') return 'warning';
  return 'primary';
}

export function getStatusTagType(
  status: AlertRecord['status'],
): TagProps['type'] {
  if (status === '未处理') return 'danger';
  if (status === '处理中') return 'warning';
  return 'success';
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'keyword',
      label: '关键词',
    },
    {
      component: 'Input',
      fieldName: 'device',
      label: $t('system.alert.device'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: levelOptions,
      },
      fieldName: 'level',
      label: $t('system.alert.level'),
    },
    {
      component: 'Select',
      componentProps: {
        clearable: true,
        options: statusOptions,
      },
      fieldName: 'status',
      label: $t('system.alert.status'),
    },
  ];
}

export function useColumns(): VxeTableGridColumns {
  return [
    {
      field: 'level',
      slots: { default: 'level' },
      title: $t('system.alert.level'),
      width: 120,
    },
    {
      field: 'content',
      minWidth: 280,
      title: $t('system.alert.content'),
    },
    {
      field: 'device',
      minWidth: 160,
      title: $t('system.alert.device'),
    },
    {
      field: 'time',
      title: $t('system.alert.time'),
      width: 120,
    },
    {
      field: 'status',
      slots: { default: 'status' },
      title: $t('system.alert.status'),
      width: 120,
    },
    {
      align: 'center',
      field: 'operation',
      fixed: 'right',
      slots: { default: 'action' },
      title: $t('system.alert.operation'),
      width: 120,
    },
  ];
}
