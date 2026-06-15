<script lang="ts" setup>
import type { SystemPlatformApi } from '#/api';
import type { PlatformRecord } from '../data';

import { computed, nextTick, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { createPlatform, updatePlatform } from '#/api';
import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

import { useFormSchema } from '../data';

const emits = defineEmits(['success']);

type PlatformFormValues = Omit<SystemPlatformApi.SystemPlatform, 'id'> & {
  safetyText?: string;
};

const formData = ref<PlatformRecord>();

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
      const values = (await formApi.getValues()) as PlatformFormValues;
      const { safetyText, ...rest } = values;
      const data = {
        ...rest,
        safety: parseSafetyText(safetyText),
      };

      if (formData.value?.id) {
        await updatePlatform(formData.value.id, data);
      } else {
        await createPlatform(data);
      }
      emits('success');
      drawerApi.close();
    } finally {
      drawerApi.unlock();
    }
  },

  async onOpenChange(isOpen) {
    if (isOpen) {
      const data = drawerApi.getData<PlatformRecord>();
      formApi.resetForm();
      formData.value = data?.id ? data : undefined;

      await nextTick();
      if (data) {
        formApi.setValues({
          ...data,
          safetyText: data.safety?.join(','),
        });
      }
    }
  },
});

const getDrawerTitle = computed(() => {
  return formData.value?.id
    ? $t('common.edit', $t('system.platform.name'))
    : $t('common.create', $t('system.platform.name'));
});

function parseSafetyText(value?: string) {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => Number(item.trim()))
    .filter((item) => !Number.isNaN(item));
}
</script>

<template>
  <Drawer :title="getDrawerTitle">
    <Form />
  </Drawer>
</template>
