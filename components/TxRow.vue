<script setup lang="ts">
import type { Tx } from '~/stores/finance'
defineProps<{ tx: Tx }>()
</script>

<template>
  <div class="tx">
    <i class="dotc" :style="{ background: catOf(tx.cat).color }"></i>
    <span class="grow">{{ tx.note || catOf(tx.cat).name }}<small class="muted"> · {{ catOf(tx.cat).name }}</small></span>
    <span class="muted">{{ jDate(tx.date) }}</span>
    <b :class="tx.type === 'in' ? 'pos' : 'neg'">{{ tx.type === 'in' ? '+' : '−' }} {{ fa(tx.amount) }}</b>
    <slot />
  </div>
</template>
