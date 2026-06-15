<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, watch } from 'vue';
import { useI18n } from '@vben/locales';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

const completedTaskCount = 94;
const abnormalTaskCount = 6;
const completionRate = Math.round(
  (completedTaskCount / (completedTaskCount + abnormalTaskCount)) * 100,
);

const { locale, t } = useI18n();
const completionChartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(completionChartRef);

function renderChart() {
  renderEcharts({
    color: ['#34d399', '#1e2a5a'],
    graphic: {
      elements: [
        {
          left: 'center',
          style: {
            align: 'center',
            fill: '#34d399',
            fontSize: 22,
            fontWeight: 700,
            text: `${completionRate}%`,
          },
          top: 'middle',
          type: 'text',
        },
      ],
    },
    series: [
      {
        avoidLabelOverlap: false,
        data: [
          { name: t('page.analyticsHome.completed'), value: completedTaskCount },
          { name: t('page.analyticsHome.abnormal'), value: abnormalTaskCount },
        ],
        itemStyle: {
          borderRadius: 10,
          borderWidth: 2,
        },
        label: {
          show: false,
        },
        labelLine: {
          show: false,
        },
        name: t('page.analyticsHome.taskCompletionRate'),
        radius: ['58%', '78%'],
        type: 'pie',
      },
    ],
    tooltip: {
      trigger: 'item',
    },
  });
}

onMounted(() => {
  renderChart();
  watch(locale, renderChart);
});
</script>

<template>
  <div
    class="flex min-h-full flex-col justify-between rounded-lg border border-border bg-card px-6 pt-6 pb-3"
  >
    <div class="text-xl font-semibold leading-[1.4]">
      {{ t('page.analyticsHome.taskCompletionRate') }}
    </div>
    <div class="flex flex-1 items-center">
      <EchartsUI ref="completionChartRef" class="h-[240px] min-h-[240px]" />
    </div>
  </div>
</template>