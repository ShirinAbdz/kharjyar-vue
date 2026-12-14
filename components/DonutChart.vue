<script setup lang="ts">
const props = defineProps<{ items: { name: string; color: string; value: number }[] }>()
const R = 40, C = 2 * Math.PI * R
const total = computed(() => props.items.reduce((s, i) => s + i.value, 0))
const segs = computed(() => { let acc = 0
  return props.items.map((i) => { const len = (i.value / total.value) * C; const s = { color: i.color, len, off: -acc }; acc += len; return s }) })
</script>

<template>
  <svg viewBox="0 0 100 100" class="donut" role="img" aria-label="سهم هر دسته از هزینه‌ها">
    <circle v-for="s in segs" :key="s.color" cx="50" cy="50" :r="R" fill="none" :stroke="s.color" stroke-width="14"
      :stroke-dasharray="`${s.len} ${C - s.len}`" :stroke-dashoffset="s.off" transform="rotate(-90 50 50)" />
    <text x="50" y="50" text-anchor="middle" class="dn">{{ fa(total) }}</text>
    <text x="50" y="60" text-anchor="middle" class="dl">تومان</text>
  </svg>
</template>
