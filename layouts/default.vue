<script setup lang="ts">
const f = useFinance()
onMounted(() => f.init())
const nav = [{ to: '/', t: 'داشبورد', i: '🏠' }, { to: '/transactions', t: 'تراکنش‌ها', i: '🧾' }]
</script>

<template>
  <div class="app">
    <aside class="side">
      <div class="brand">👛 خرج‌یار</div>
      <NuxtLink v-for="n in nav" :key="n.to" :to="n.to" class="nav" active-class="on">{{ n.i }} {{ n.t }}</NuxtLink>
      <button class="nav" @click="f.exportCsv()">⬇️ خروجی CSV</button>
      <button class="nav theme" @click="f.theme = f.theme === 'dark' ? 'light' : 'dark'">
        {{ f.theme === 'dark' ? '☀️ حالت روشن' : '🌙 حالت تاریک' }}
      </button>
    </aside>
    <main class="main"><slot /></main>
  </div>
</template>
