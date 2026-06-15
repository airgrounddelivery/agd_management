<script lang="ts" setup>
import AlertTrend from './alert-trend.vue';
import CompletionRate from './completion-rate.vue';
import DeviceStatus from './device-status.vue';
import Overview from './overview.vue';
import PlatformThroughput from './platform-throughput.vue';
</script>

<template>
  <div class="flex min-h-full flex-col gap-4 p-4 max-sm:p-3">
    <section class="grid items-stretch gap-4 xl:grid-cols-[3fr_1fr]">
      <div class="flex flex-col gap-4">
        <Overview />
        <DeviceStatus />
      </div>

      <CompletionRate />
    </section>

    <PlatformThroughput />

    <AlertTrend />
  </div>
</template>
