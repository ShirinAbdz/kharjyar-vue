const D = '۰۱۲۳۴۵۶۷۸۹'
export const fa = (n: number | string) => Number(n).toLocaleString('fa-IR')
export const faDigits = (s: string) => s.replace(/\d/g, (d) => D[+d])
export const MONTHS = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']

// تبدیل تاریخ میلادی (YYYY-MM-DD) به شمسی
export function toJ(iso: string) {
  const [gy, gm, gd] = iso.split('-').map(Number)
  const g = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
  const gy2 = gm > 2 ? gy + 1 : gy
  let days = 355666 + 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + g[gm - 1]
  let jy = -1595 + 33 * Math.floor(days / 12053)
  days %= 12053
  jy += 4 * Math.floor(days / 1461)
  days %= 1461
  if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365 }
  const m = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30)
  const d = 1 + (days < 186 ? days % 31 : (days - 186) % 30)
  return { y: jy, m, d }
}
export const jDate = (iso: string) => {
  const { y, m, d } = toJ(iso)
  return faDigits([y, String(m).padStart(2, '0'), String(d).padStart(2, '0')].join('/'))
}
