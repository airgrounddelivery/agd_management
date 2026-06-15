<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, watch } from 'vue';
import { useI18n } from '@vben/locales';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { ElCard, ElText } from 'element-plus';

const { locale, t } = useI18n();
const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const hours = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'];
const alertCounts = [2, 1, 3, 5, 4, 8, 12, 7, 9, 6, 4, 2];

function renderChart() {
  renderEcharts({
    grid: {
      bottom: 12,
      containLabel: true,
      left: 8,
      right: 8,
      top: 24,
    },
    series: [
      {
        areaStyle: {
          color: {
            colorStops: [
              {
                color: 'rgba(248, 113, 113, 0.18)',
                offset: 0,
              },
              {
                color: 'rgba(248, 113, 113, 0)',
                offset: 1,
              },
            ],
            type: 'linear',
            x: 0,
            x2: 0,
            y: 0,
            y2: 1,
          },
        },
        data: alertCounts,
        itemStyle: {
          color: '#f87171',
        },
        lineStyle: {
          color: '#f87171',
          width: 2,
        },
        name: t('page.analyticsHome.alertCount'),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        type: 'line',
      },
    ],
    tooltip: {
      trigger: 'axis',
      valueFormatter: (value) => t('page.analyticsHome.times', { value }),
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
      data: hours,
      type: 'category',
    },
    yAxis: {
      max: 14,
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
      <ElText tag="span">{{ t('page.analyticsHome.alertTrend24h') }}</ElText>
      <ElText class="ml-3" size="small" tag="span" type="info">
        {{ t('page.analyticsHome.last24Hours') }}
      </ElText>
    </template>

    <EchartsUI ref="chartRef" class="h-[260px]" />
  </ElCard>
</template>