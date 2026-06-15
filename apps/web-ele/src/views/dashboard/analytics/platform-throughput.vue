<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, watch } from 'vue';
import { useI18n } from '@vben/locales';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { ElCard } from 'element-plus';

const { locale, t } = useI18n();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const platforms = ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07', 'P-08'];
const rates = [5.2, 4.2, 3.8, 6.1, 0, 4.5, 2.9, 3.3];

function renderChart() {
  renderEcharts({
    grid: {
      bottom: 12,
      containLabel: true,
      left: 8,
      right: 8,
      top: 28,
    },
    series: [
      {
        barMaxWidth: 42,
        data: rates.map((value, index) => ({
          itemStyle: {
            borderRadius: [6, 6, 0, 0],
            color: index === 4 ? '#f87171' : '#4da8da',
          },
          value,
        })),
        label: {
          color: '#5a6388',
          position: 'top',
          show: true,
        },
        name: t('page.analyticsHome.throughputCapacity'),
        type: 'bar',
      },
    ],
    tooltip: {
      trigger: 'axis',
      valueFormatter: (value) =>
        t('page.analyticsHome.sortiesPerHour', { value }),
    },
    xAxis: {
      axisLine: {
        lineStyle: {
          color: '#d8dce8',
        },
      },
      axisTick: {
        show: false,
      },
      data: platforms,
      type: 'category',
    },
    yAxis: {
      axisLabel: {
        formatter: '{value}',
      },
      max: 7,
      splitLine: {
        show: false,
      },
      type: 'value',
    },
  });
}

onMounted(() => {
  renderChart();
  watch(locale, renderChart);
});
</script>

<template>
  <ElCard shadow="never">
    <template #header>
      <span>{{ t('page.analyticsHome.platformThroughput') }}</span>
    </template>

    <EchartsUI ref="chartRef" class="h-[260px]" />
  </ElCard>
</template>