import { defineStore } from 'pinia'

export const CATS = [
  { id: 'food', name: 'خوراک', color: '#f472b6' },
  { id: 'transport', name: 'حمل‌ونقل', color: '#94a3b8' },
  { id: 'fun', name: 'تفریح و سرگرمی', color: '#34d399' },
  { id: 'bills', name: 'قبوض', color: '#fdba74' },
  { id: 'other', name: 'سایر', color: '#fb923c' },
  { id: 'salary', name: 'حقوق', color: '#60a5fa' }
]
export const catOf = (id: string) => CATS.find((c) => c.id === id) || CATS[4]

export interface Tx { id: string; type: 'in' | 'out'; amount: number; cat: string; date: string; note: string }

const iso = (off: number) => { const d = new Date(); d.setDate(d.getDate() - off); return d.toISOString().slice(0, 10) }
const mk = (off: number, type: Tx['type'], amount: number, cat: string, note: string): Tx =>
  ({ id: crypto.randomUUID(), type, amount, cat, note, date: iso(off) })

const seed = (): Tx[] => [
  mk(0, 'out', 350000, 'food', 'رستوران'), mk(1, 'in', 5000000, 'salary', 'حقوق'),
  mk(2, 'out', 1200000, 'food', 'خرید مواد غذایی'), mk(4, 'out', 400000, 'transport', 'اسنپ'),
  mk(7, 'out', 600000, 'bills', 'قبض برق و گاز'), mk(10, 'out', 500000, 'fun', 'سینما'),
  ...[1, 2, 3, 4].flatMap((m) => [
    mk(30 * m + 2, 'out', 2000000 + m * 350000, 'food', 'خوراک ماهانه'),
    mk(30 * m + 5, 'out', 700000, 'bills', 'قبوض'),
    mk(30 * m + 1, 'in', 15000000, 'salary', 'حقوق')
  ])
]

export const useFinance = defineStore('finance', () => {
  const txs = ref<Tx[]>([])
  const budgets = ref<Record<string, number>>({ food: 5000000 })
  const theme = ref<'dark' | 'light'>('dark')

  function init() {
    const raw = localStorage.getItem('kharjyar')
    if (raw) {
      const s = JSON.parse(raw)
      txs.value = s.txs; budgets.value = s.budgets; theme.value = s.theme
    } else txs.value = seed()
    watch([txs, budgets, theme], () => localStorage.setItem('kharjyar', JSON.stringify({ txs: txs.value, budgets: budgets.value, theme: theme.value })), { deep: true })
    watch(theme, (t) => (document.documentElement.dataset.theme = t), { immediate: true })
  }

  const save = (t: Omit<Tx, 'id'> & { id?: string }) => {
    if (t.id) { const i = txs.value.findIndex((x) => x.id === t.id); txs.value[i] = t as Tx }
    else txs.value.unshift({ ...t, id: crypto.randomUUID() })
  }
  const remove = (id: string) => (txs.value = txs.value.filter((t) => t.id !== id))
  const sorted = computed(() => [...txs.value].sort((a, b) => b.date.localeCompare(a.date)))

  const sum = (type: Tx['type'], y: number, m: number, cat?: string) =>
    txs.value.filter((t) => { const j = toJ(t.date); return t.type === type && j.y === y && j.m === m && (!cat || t.cat === cat) })
      .reduce((s, t) => s + t.amount, 0)

  const now = computed(() => toJ(iso(0)))
  const prev = computed(() => (now.value.m === 1 ? { y: now.value.y - 1, m: 12 } : { y: now.value.y, m: now.value.m - 1 }))
  const income = computed(() => sum('in', now.value.y, now.value.m))
  const expense = computed(() => sum('out', now.value.y, now.value.m))
  const pct = (cur: number, old: number) => (old ? Math.round(((cur - old) / old) * 100) : 0)
  const incomeDelta = computed(() => pct(income.value, sum('in', prev.value.y, prev.value.m)))
  const expenseDelta = computed(() => pct(expense.value, sum('out', prev.value.y, prev.value.m)))

  const byCat = computed(() => CATS.filter((c) => c.id !== 'salary')
    .map((c) => ({ ...c, value: sum('out', now.value.y, now.value.m, c.id) })).filter((c) => c.value > 0))

  const trend = computed(() => {
    let { y, m } = now.value
    const out = []
    for (let i = 0; i < 5; i++) {
      out.unshift({ label: MONTHS[m - 1], value: sum('out', y, m) })
      m === 1 ? ((m = 12), y--) : m--
    }
    return out
  })

  function exportCsv() {
    const rows = [['تاریخ', 'نوع', 'دسته', 'مبلغ', 'توضیح'], ...sorted.value.map((t) =>
      [jDate(t.date), t.type === 'in' ? 'درآمد' : 'هزینه', catOf(t.cat).name, t.amount, `"${t.note.replace(/"/g, '""')}"`])]
    const blob = new Blob(['\ufeff' + rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob); a.download = 'kharjyar.csv'; a.click(); URL.revokeObjectURL(a.href)
  }

  return { txs, budgets, theme, init, save, remove, sorted, income, expense, incomeDelta, expenseDelta, byCat, trend, exportCsv }
})
