<script lang="ts" setup>
import type { SystemAccountApi } from '#/api/system/account';
import type { AccountRecord } from '../data';

import { computed, reactive, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import {
  ElForm,
  ElFormItem,
  ElInput,
  ElOption,
  ElSelect,
  ElSwitch,
} from 'element-plus';

import { createAccount, updateAccount } from '#/api/system/account';

import { USER_ROLE_OPTIONS, USER_STATUS_OPTIONS } from '../data';

const emit = defineEmits<{ success: [] }>();

const formData = ref<AccountRecord>();
const model = reactive<Omit<SystemAccountApi.Account, 'id'>>({
  isSupervisor: false,
  lastLoginAt: '',
  nickname: '',
  phone: '',
  role: 'user',
  status: 1,
});

const title = computed(() => (formData.value?.id ? '编辑用户' : '新增用户'));

const [Drawer, drawerApi] = useVbenDrawer({
  async onConfirm() {
    drawerApi.lock();
    try {
      if (formData.value?.id) {
        await updateAccount(formData.value.id, model);
      } else {
        await createAccount(model);
      }
      emit('success');
      drawerApi.close();
    } finally {
      drawerApi.unlock();
    }
  },
  onOpenChange(isOpen) {
    if (isOpen) {
      const data = drawerApi.getData<AccountRecord>();
      formData.value = data?.id ? data : undefined;
      model.isSupervisor = data?.isSupervisor ?? false;
      model.lastLoginAt = data?.lastLoginAt ?? '';
      model.nickname = data?.nickname ?? '';
      model.phone = data?.phone ?? '';
      model.role = data?.role ?? 'user';
      model.status = data?.status ?? 1;
    }
  },
});
</script>

<template>
  <Drawer :title="title">
    <ElForm label-width="110px" :model="model">
      <ElFormItem label="昵称" required>
        <ElInput v-model="model.nickname" />
      </ElFormItem>
      <ElFormItem label="手机号" required>
        <ElInput v-model="model.phone" />
      </ElFormItem>
      <ElFormItem label="状态" required>
        <ElSelect v-model="model.status">
          <ElOption
            v-for="item in USER_STATUS_OPTIONS.filter((option) => option.value !== undefined)"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </ElSelect>
      </ElFormItem>
      <ElFormItem label="角色" required>
        <ElSelect v-model="model.role">
          <ElOption
            v-for="item in USER_ROLE_OPTIONS.filter((option) => option.value !== '')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </ElSelect>
      </ElFormItem>
      <ElFormItem label="市场后台账号">
        <ElSwitch
          v-model="model.isSupervisor"
          active-text="已授权"
          inactive-text="未授权"
        />
      </ElFormItem>
    </ElForm>
  </Drawer>
</template>
