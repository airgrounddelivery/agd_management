<script lang="ts" setup>
import type { AccountRecord } from '../data';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import {
  ElButton,
  ElCard,
  ElDescriptions,
  ElDescriptionsItem,
  ElSpace,
  ElTag,
} from 'element-plus';

import {
  getRoleLabel,
  getRoleTagType,
  getStatusLabel,
  getStatusTagType,
} from '../data';
import Form from './form.vue';
import PasswordForm from './password-form.vue';
import PhoneForm from './phone-form.vue';

const emit = defineEmits<{ success: [] }>();

const userData = ref<AccountRecord>();

const roleTagType = computed(() => getRoleTagType(userData.value?.role));
const statusTagType = computed(() => getStatusTagType(userData.value?.status));

const [FormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [PasswordDrawer, passwordDrawerApi] = useVbenDrawer({
  connectedComponent: PasswordForm,
  destroyOnClose: true,
});

const [PhoneDrawer, phoneDrawerApi] = useVbenDrawer({
  connectedComponent: PhoneForm,
  destroyOnClose: true,
});

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen) {
    if (isOpen) {
      userData.value = drawerApi.getData<AccountRecord>();
    }
  },
});

function onEdit() {
  formDrawerApi.setData(userData.value).open();
}

function onSetPassword() {
  passwordDrawerApi.setData(userData.value).open();
}

function onChangePhone() {
  phoneDrawerApi.setData(userData.value).open();
}

function onSuccess() {
  emit('success');
}
</script>

<template>
  <Drawer :footer="false" title="用户详情">
    <FormDrawer @success="onSuccess" />
    <PasswordDrawer @success="onSuccess" />
    <PhoneDrawer @success="onSuccess" />

    <div v-if="userData" class="flex flex-col gap-4">
      <ElSpace class="w-full justify-end">
        <ElButton @click="onEdit">编辑</ElButton>
        <ElButton type="primary" @click="onSetPassword">设置密码</ElButton>
        <ElButton type="primary" @click="onChangePhone">换绑手机号</ElButton>
      </ElSpace>

      <ElCard shadow="never">
        <template #header>基本信息</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="用户ID">
            {{ userData.id }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="昵称">
            {{ userData.nickname }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="手机号">
            {{ userData.phone }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard shadow="never">
        <template #header>账号权限</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="角色">
            <ElTag :type="roleTagType">
              {{ getRoleLabel(userData.role) }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="状态">
            <ElTag :type="statusTagType">
              {{ getStatusLabel(userData.status) }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="市场后台登录">
            <ElTag :type="userData.isSupervisor ? 'success' : 'info'">
              {{ userData.isSupervisor ? '已授权' : '未授权' }}
            </ElTag>
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>

      <ElCard shadow="never">
        <template #header>登录信息</template>
        <ElDescriptions :column="1" border>
          <ElDescriptionsItem label="最近登录">
            {{ userData.lastLoginAt ?? '-' }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="创建时间">
            {{ userData.createdAt ?? '-' }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </ElCard>
    </div>
  </Drawer>
</template>
