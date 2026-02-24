// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
    extends: ['docus'],
    tailwindcss: {
        viewer: false // Otimização para não carregar visualizador tailwind em produção
    },
    colorMode: {
        preference: 'dark'
    }
})
