<script setup lang="ts">
import { CATS } from '~/stores/finance'
const f = useFinance()
const today = () => new Date().toISOString().slice(0, 10)
const blank = () => ({ id: '', type: 'out' as 'in' | 'out', amount: 0, cat: 'food', date: today(), note: '' })
const form = reactive(blank())
const q = ref(''), ftype = ref(''), fcat = ref('')

const list = computed(() => f.sorted.filter((t) =>
  (!ftype.value || t.type === ftype.value) && (!fcat.value || t.cat === fcat.value) &&
  (!q.value || t.note.includes(q.value))))

const submit = () => {
  if (!form.amount || form.amount <= 0) return
  f.save({ ...form, id: form.id || undefined })
  Object.assign(form, blank())
}
const edit = (t: any) => Object.assign(form, t)
</script>

<template>
  <section class="card">
    <h3>{{ form.id ? 'ویرایش تراکنش' : 'تراکنش جدید' }}</h3>
    <div class="form">
      <select v-model="form.type"><option value="out">هزینه</option><option value="in">درآمد</option></select>
      <input type="number" min="0" v-model.number="form.amount" placeholder="مبلغ (تومان)" />
      <select v-model="form.cat"><option v-for="c in CATS" :key="c.id" :value="c.id">{{ c.name }}</option></select>
      <input type="date" v-model="form.date" />
      <input v-model.trim="form.note" placeholder="توضیح" />
      <button class="btn" @click="submit">{{ form.id ? 'ذخیره' : 'افزودن' }}</button>
    </div>
    <small class="muted">تاریخ ثبت‌شده: {{ jDate(form.date) }}</small>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="form">
      <input v-model.trim="q" placeholder="جستجو در تراکنش‌ها..." />
      <select v-model="ftype"><option value="">همه</option><option value="in">درآمد</option><option value="out">هزینه</option></select>
      <select v-model="fcat"><option value="">همه دسته‌ها</option><option v-for="c in CATS" :key="c.id" :value="c.id">{{ c.name }}</option></select>
    </div>
    <TxRow v-for="t in list" :key="t.id" :tx="t">
      <button class="ic" @click="edit(t)" aria-label="ویرایش">✏️</button>
      <button class="ic" @click="f.remove(t.id)" aria-label="حذف">🗑️</button>
    </TxRow>
    <p v-if="!list.length" class="muted">تراکنشی پیدا نشد.</p>
  </section>
</template>
