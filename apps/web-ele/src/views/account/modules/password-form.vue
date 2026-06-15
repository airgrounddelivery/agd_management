<script lang="ts" setup>
import type { AccountRecord } from '../data';

import { reactive, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { ElForm, ElFormItem, ElInput } from 'element-plus';

const emit = defineEmits<{ success: [] }>();

const userData = ref<AccountRecord>();
const model = reactive({
  password: '',
});

const [Drawer, drawerApi] = useVbenDrawer({
  onConfirm() {
    emit('success');
    drawerApi.close();
  },
  onOpenChange(isOpen) {
    if (isOpen) {
      userData.value = drawerApi.getData<AccountRecord>();
      model.password = '';
    }
  },
});
</script>

<template>
  <Drawer :title="`设置密码 ${userData?.nickname ?? ''}`">
    <ElForm label-width="90px" :model="model">
      <ElFormItem label="新密码" required>
        <ElInput v-model="model.password" show-password type="password" />
      </ElFormItem>
    </ElForm>
  </Drawer>
</template>
