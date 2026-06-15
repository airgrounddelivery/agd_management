<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref, watch } from 'vue';

import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { ElCard, ElSpace, ElTag, ElText } from 'element-plus';

import type { PlatformRecord } from '../data';

const props = defineProps<{
  platforms: PlatformRecord[];
}>();

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

const routes: Array<[string, string]> = [
  ['P-01', 'P-05'],
  ['P-05', 'P-02'],
  ['P-04', 'P-07'],
  ['P-07', 'P-03'],
];

const typeColors: Record<string, string> = {
  人工转运点: '#34d399',
  综合转运点: '#f59e0b',
  自动转运点: '#4da8da',
};

function getPoint(id: string) {
  return props.platforms.find((item) => item.platformId === id);
}

function renderMap() {
  const routeLines = routes.flatMap(([from, to]) => {
    const fromPoint = getPoint(from);
    const toPoint = getPoint(to);
    if (
      fromPoint?.x === undefined ||
      fromPoint.y === undefined ||
      toPoint?.x === undefined ||
      toPoint.y === undefined
    ) {
      return [];
    }

    return [
      {
        coords: [
          [fromPoint.x, fromPoint.y],
          [toPoint.x, toPoint.y],
        ],
      },
    ];
  });

  renderEcharts({
    backgroundColor: '#0d1230',
    grid: {
      bottom: 12,
      left: 12,
      right: 12,
      top: 12,
    },
    series: [
      {
        coordinateSystem: 'cartesian2d',
        data: routeLines,
        effect: {
          color: '#4da8da',
          show: true,
          symbolSize: 4,
        },
        lineStyle: {
          color: 'rgba(77, 168, 218, 0.45)',
          curveness: 0.12,
          type: 'dashed',
          width: 1.4,
        },
        silent: true,
        type: 'lines',
      },
      {
        data: props.platforms.map((item) => ({
          itemStyle: {
            color: item.color,
          },
          label: {
            formatter: `${item.platformId} ${item.name}`,
          },
          name: item.name,
          value: [item.x, item.y, item.status, item.type],
        })),
        emphasis: {
          scale: 1.2,
        },
        label: {
          color: '#a0aec0',
          distance: 12,
          fontSize: 11,
          position: 'top',
          show: true,
        },
        symbolSize: 16,
        type: 'scatter',
      },
    ],
    tooltip: {
      formatter: '{b}<br />状态：{@[2]}<br />类型：{@[3]}',
      trigger: 'item',
    },
    xAxis: {
      max: 680,
      min: 0,
      show: false,
      type: 'value',
    },
    yAxis: {
      inverse: true,
      max: 170,
      min: 0,
      show: false,
      type: 'value',
    },
  });
}

onMounted(renderMap);
watch(() => props.platforms, renderMap);
</script>

<template>
  <ElCard class="mb-4" shadow="never">
    <template #header>
      <ElSpace class="w-full justify-between">
        <ElText tag="span">平台地图</ElText>
        <ElSpace>
          <ElTag
            v-for="(color, type) in typeColors"
            :key="type"
            :color="color"
            effect="dark"
            size="small"
          >
            {{ type }}
          </ElTag>
        </ElSpace>
      </ElSpace>
    </template>

    <EchartsUI ref="chartRef" height="360px" />
  </ElCard>
</template>
