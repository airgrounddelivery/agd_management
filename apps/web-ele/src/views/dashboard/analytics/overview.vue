<script lang="ts" setup>
import type { AnalysisOverviewItem } from '@vben/common-ui';

import { computed } from 'vue';
import { useI18n } from '@vben/locales';

import { AnalysisOverview } from '@vben/common-ui';
import { SvgCakeIcon, SvgCardIcon, SvgDownloadIcon } from '@vben/icons';

const completedTaskCount = 94;
const abnormalTaskCount = 6;

const { locale, t } = useI18n();

const overviewItems = computed<AnalysisOverviewItem[]>(() => {
  locale.value;

  return [
    {
      icon: SvgCardIcon,
      title: t('page.analyticsHome.todayCompletedTasks'),
      totalTitle: t('page.analyticsHome.totalCompletedTasks'),
      totalValue: 120_000,
      value: completedTaskCount,
    },
    {
      icon: SvgDownloadIcon,
      title: t('page.analyticsHome.todayAbnormalTasks'),
      totalTitle: t('page.analyticsHome.totalAbnormalTasks'),
      totalValue: 1_000,
      value: abnormalTaskCount,
    },
    {
      icon: SvgCakeIcon,
      title: t('page.analyticsHome.inProgressTasks'),
      totalTitle: t('page.analyticsHome.currentInProgress'),
      totalValue: 2,
      value: 2,
    },
  ];
});
</script>

<template>
  <AnalysisOverview class="lg:grid-cols-3!" :items="overviewItems" />
</template>