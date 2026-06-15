import { randomUUID } from 'node:crypto';

export interface MockTask {
  createTime: string;
  id: string;
  name: string;
  remark?: string;
  status: 0 | 1;
}

const formatterCN = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

function now() {
  return formatterCN.format(new Date());
}

const tasks: MockTask[] = [
  {
    createTime: now(),
    id: randomUUID(),
    name: '巡检任务',
    remark: '园区例行巡检',
    status: 1,
  },
  {
    createTime: now(),
    id: randomUUID(),
    name: '返航测试',
    remark: '验证自动返航流程',
    status: 0,
  },
];

export function createTask(data: Partial<MockTask>) {
  const task: MockTask = {
    createTime: now(),
    id: randomUUID(),
    name: data.name || '未命名任务',
    remark: data.remark,
    status: data.status === 0 ? 0 : 1,
  };
  tasks.unshift(task);
  return task;
}

export function deleteTask(id: string) {
  const index = tasks.findIndex((item) => item.id === id);
  if (index >= 0) {
    tasks.splice(index, 1);
  }
}

export function getTaskList() {
  return tasks;
}

export function updateTask(id: string, data: Partial<MockTask>) {
  const index = tasks.findIndex((item) => item.id === id);
  if (index < 0) return;

  tasks[index] = {
    ...tasks[index],
    ...data,
    id,
  };
  return tasks[index];
}
