<script lang="ts" setup>
import type { AccountRecord } from '../data';

import { reactive, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { ElForm, ElFormItem, ElInput } from 'element-plus';

const emit = defineEmits<{ success: [] }>();

const userData = ref<AccountRecord>();
const model = reactive({
  phone: '',
});

const [Drawer, drawerApi] = useVbenDrawer({
  onConfirm() {
    emit('success');
    drawerApi.close();
  },
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = drawerApi.getData<AccountRecord>();
      userData.value = data;
      model.phone = data?.phone ?? '';
    }
  },
});
</script>

<template>
  <Drawer :title="`换绑手机号 ${userData?.nickname ?? ''}`">
    <ElForm label-width="90px" :model="model">
      <ElFormItem label="手机号" required>
        <ElInput v-model="model.phone" />
      </ElFormItem>
    </ElForm>
  </Drawer>
</template>
