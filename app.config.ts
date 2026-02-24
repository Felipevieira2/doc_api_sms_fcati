import { defineAppConfig } from "nuxt/app";

export default defineAppConfig({
    docus: {
        title: 'FCA SMS',
        description: 'SaaS minimalista de API de SMS para integração rápida.',
        image: '',
        socials: {
        },
        aside: {
            level: 0,
            collapsed: false,
            exclude: []
        },
        main: {
            padded: true,
            fluid: false
        },
        header: {
            logo: false,
            title: 'FCA SMS API',
            showLinkIcon: true,
            exclude: [],
            fluid: false
        },
        footer: {
            credits: {
                text: 'FCA SMS API',
                href: '#'
            },
            iconLinks: []
        }
    }
})
