<script setup lang="ts">
const props = defineProps<{ points: { label: string; value: number }[] }>()
const W = 400, H = 190, P = 28
const max = computed(() => Math.max(...props.points.map((p) => p.value), 1))
const xy = computed(() => props.points.map((p, i) => ({
  ...p, x: P + (i * (W - 2 * P)) / Math.max(props.points.length - 1, 1), y: H - P - (p.value / max.value) * (H - 2 * P - 14)
})))
const line = computed(() => xy.value.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' '))
const area = computed(() => `${line.value} L${xy.value.at(-1)!.x} ${H - P} L${P} ${H - P} Z`)
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="line" role="img" aria-label="روند هزینه‌ها">
    <path :d="area" class="area" /><path :d="line" class="stroke" />
    <g v-for="p in xy" :key="p.label">
      <circle :cx="p.x" :cy="p.y" r="4" class="dot" />
      <text :x="p.x" :y="H - 8" text-anchor="middle" class="lbl">{{ p.label }}</text>
    </g>
    <text :x="xy.at(-1)!.x" :y="xy.at(-1)!.y - 10" text-anchor="middle" class="lbl hi">{{ fa(xy.at(-1)!.value) }}</text>
  </svg>
</template>
