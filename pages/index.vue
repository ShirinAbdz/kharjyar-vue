<script setup lang="ts">
const f = useFinance()
const FOOD = 'food'
const foodSpent = computed(() => f.byCat.find((c) => c.id === FOOD)?.value ?? 0)
const foodPct = computed(() => Math.min(100, Math.round((foodSpent.value / (f.budgets[FOOD] || 1)) * 100)))
const total = computed(() => f.byCat.reduce((s, c) => s + c.value, 0))
const delta = (n: number) => `${n >= 0 ? '↑' : '↓'} ${fa(Math.abs(n))}٪ نسبت به ماه قبل`
</script>

<template>
  <div class="grid">
    <div class="stat bal"><span>مانده جاری</span><b>{{ fa(f.income - f.expense) }} <small>تومان</small></b></div>
    <div class="stat exp"><span>جمع هزینه‌ها</span><b>{{ fa(f.expense) }} <small>تومان</small></b><em>{{ delta(f.expenseDelta) }}</em></div>
    <div class="stat inc"><span>جمع درآمد</span><b>{{ fa(f.income) }} <small>تومان</small></b><em>{{ delta(f.incomeDelta) }}</em></div>

    <section class="card c2">
      <h3>روند هزینه‌ها در ماه‌های اخیر</h3>
      <LineChart :points="f.trend" />
    </section>
    <section class="card">
      <h3>سهم هر دسته از هزینه‌ها</h3>
      <div v-if="f.byCat.length" class="donutbox">
        <DonutChart :items="f.byCat" />
        <ul class="legend">
          <li v-for="c in f.byCat" :key="c.id"><i :style="{ background: c.color }"></i>{{ c.name }}<b>{{ fa(Math.round((c.value / total) * 100)) }}٪</b></li>
        </ul>
      </div>
      <p v-else class="muted">این ماه هزینه‌ای ثبت نشده.</p>
    </section>

    <section class="card">
      <h3>بودجه خوراک</h3>
      <label class="muted">سقف ماهانه (تومان)
        <input type="number" min="0" step="100000" v-model.number="f.budgets[FOOD]" />
      </label>
      <div class="track"><div :style="{ width: foodPct + '%' }" :class="{ warn: foodPct >= 80 }"></div></div>
      <p :class="{ warnt: foodPct >= 80 }">{{ fa(foodPct) }}٪ مصرف شده <span v-if="foodPct >= 80">⚠️ نزدیک سقف بودجه!</span></p>
    </section>
    <section class="card c2">
      <h3>آخرین تراکنش‌ها <NuxtLink to="/transactions" class="more">مشاهده همه</NuxtLink></h3>
      <TxRow v-for="t in f.sorted.slice(0, 4)" :key="t.id" :tx="t" />
    </section>
  </div>
</template>
