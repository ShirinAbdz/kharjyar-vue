export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  ssr: false, // اپ کاملاً کلاینتی؛ دیتا در localStorage ذخیره می‌شود
  modules: ["@pinia/nuxt"],
  css: ["~/assets/main.css"],
  app: {
    head: {
      title: "خرج‌یار",
      htmlAttrs: { lang: "fa", dir: "rtl" },
      link: [
        { rel: "icon", type: "image/png", href: "/icon.png" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap",
        },
      ],
    },
  },
});
