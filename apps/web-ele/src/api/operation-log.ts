import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

import type { OperationLogRecord } from '#/views/operation-log/data';

const taskServerURL =
  import.meta.env.VITE_TASK_API_URL || 'http://localhost:5003';

export namespace OperationLogApi {
  export interface RawOperationLog {
    action: string;
    created_at: string;
    description: string;
    duration: number;
    extra?: Record<string, unknown>;
    id: string;
    ip: string;
    method: OperationLogRecord['method'];
    module: string;
    path: string;
    request_body?: string;
    role: string;
    status_code: number;
    target_id?: string;
    target_type?: string;
    user_agent?: string;
    user_id: string;
    user_name: string;
  }

  export interface RawListResult {
    list: RawOperationLog[];
    page: number;
    page_size: number;
    total: number;
    total_pages: number;
  }

  export interface ListParams {
    action?: string;
    end_time?: string;
    keyword?: string;
    module?: string;
    page?: number;
    page_size?: number;
    portal?: string;
    start_time?: string;
    target_id?: string;
    user_id?: string;
  }
}

function resolvePortal(row: OperationLogApi.RawOperationLog) {
  return row.extra?.portal === 'supervisor' ||
    row.path?.startsWith('/api/v1/supervisor')
    ? 'supervisor'
    : 'management';
}

function mapLog(row: OperationLogApi.RawOperationLog): OperationLogRecord {
  return {
    action: row.action,
    createdAt: row.created_at,
    description: row.description,
    duration: row.duration,
    extra: row.extra,
    id: row.id,
    ip: row.ip,
    method: row.method,
    module: row.module,
    path: row.path,
    portal: resolvePortal(row),
    requestBody: row.request_body,
    role: row.role,
    statusCode: row.status_code,
    targetId: row.target_id,
    targetType: row.target_type,
    userAgent: row.user_agent,
    userId: row.user_id,
    userName: row.user_name,
  };
}

async function getOperationLogList(params: OperationLogApi.ListParams) {
  const result = await requestClient.get<OperationLogApi.RawListResult>(
    `${taskServerURL}/api/v1/admin/operation-logs`,
    { params },
  );

  return {
    items: result.list.map(mapLog),
    total: result.total,
  };
}

async function getOperationLogDetail(id: string) {
  const result = await requestClient.get<OperationLogApi.RawOperationLog>(
    `${taskServerURL}/api/v1/admin/operation-logs/${id}`,
  );
  return mapLog(result);
}

function mapGridParams(
  page: { currentPage: number; pageSize: number },
  formValues: Recordable<any>,
): OperationLogApi.ListParams {
  const dateRange = formValues.dateRange ?? [];
  return {
    action: formValues.action,
    end_time: dateRange[1],
    keyword: formValues.keyword,
    module: formValues.module,
    page: page.currentPage,
    page_size: page.pageSize,
    portal: formValues.portal,
    start_time: dateRange[0],
    target_id: formValues.targetId,
    user_id: formValues.userId,
  };
}

export { getOperationLogDetail, getOperationLogList, mapGridParams };
