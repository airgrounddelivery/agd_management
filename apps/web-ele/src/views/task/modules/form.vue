<script lang="ts" setup>
import type { TaskRecord } from '../data';

import { computed, nextTick, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { createTask, updateTask } from '#/api';
import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

import {
  getDefaultTaskResourceValues,
  useFormSchema,
} from '../data';
import { ensureResourceOptions } from '../../_shared/resource-options';

const emits = defineEmits(['success']);

const formData = ref<TaskRecord>();

function splitRoute(route?: string) {
  const defaults = getDefaultTaskResourceValues();
  const [startPoint = defaults.startPoint, endPoint = defaults.endPoint] =
    route?.split('→') ?? [];

  return {
    endPoint,
    startPoint,
  };
}

function splitDevice(device?: string) {
  const defaults = getDefaultTaskResourceValues();
  const [uDevice = defaults.uDevice, rDevice = defaults.rDevice] =
    device?.split(' / ') ?? [];

  return {
    rDevice,
    uDevice,
  };
}

const [Form, formApi] = useVbenForm({
  schema: useFormSchema(),
  showDefaultActions: false,
});

const [Drawer, drawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;

    drawerApi.lock();
    try {
      const values = await formApi.getValues();
      const taskValues = {
        ...values,
        device: `${values.uDevice} / ${values.rDevice}`,
        route: `${values.startPoint}→${values.endPoint}`,
      };
      if (formData.value?.id) {
        await updateTask(formData.value.id, taskValues);
      } else {
        await createTask(taskValues);
      }
      emits('success');
      drawerApi.close();
    } finally {
      drawerApi.unlock();
    }
  },

  async onOpenChange(isOpen) {
    if (isOpen) {
      await ensureResourceOptions();
      const data = drawerApi.getData<TaskRecord>();
      formApi.resetForm();

      if (data?.id) {
        formData.value = data;
      } else {
        formData.value = undefined;
      }

      await nextTick();
      if (data) {
        formApi.setValues({
          ...data,
          ...splitDevice(data.device),
          ...splitRoute(data.route),
        });
      } else {
        formApi.setValues(getDefaultTaskResourceValues());
      }
    }
  },
});

const getDrawerTitle = computed(() => {
  return formData.value?.id
    ? $t('system.task.edit')
    : $t('system.task.create');
});
</script>

<template>
  <Drawer :title="getDrawerTitle">
    <Form />
  </Drawer>
</template>
