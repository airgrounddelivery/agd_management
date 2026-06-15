<script lang="ts" setup>
import type { SystemRobotApi } from '#/api';
import type { RobotRecord } from '../data';

import { computed, nextTick, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { createRobot, updateRobot } from '#/api';
import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

import { useFormSchema } from '../data';

const emits = defineEmits(['success']);

const formData = ref<RobotRecord>();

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
      const values =
        (await formApi.getValues()) as Omit<SystemRobotApi.SystemRobot, 'id'>;
      if (formData.value?.id) {
        await updateRobot(formData.value.id, values);
      } else {
        await createRobot(values);
      }
      emits('success');
      drawerApi.close();
    } finally {
      drawerApi.unlock();
    }
  },

  async onOpenChange(isOpen) {
    if (isOpen) {
      const data = drawerApi.getData<RobotRecord>();
      formApi.resetForm();
      formData.value = data?.id ? data : undefined;

      await nextTick();
      if (data) {
        formApi.setValues(data);
      }
    }
  },
});

const getDrawerTitle = computed(() => {
  return formData.value?.id
    ? $t('common.edit', $t('system.robot.name'))
    : $t('common.create', $t('system.robot.name'));
});
</script>

<template>
  <Drawer :title="getDrawerTitle">
    <Form />
  </Drawer>
</template>
