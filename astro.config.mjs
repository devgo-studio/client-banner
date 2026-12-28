// @ts-check
import { defineConfig, fontProviders, envField } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const DEFAULT_SITE_URL = "https://devgo.studio";

/** @param {string | undefined} raw */
function resolveSiteUrl(raw) {
    const value = (raw ?? "").trim();
    if (!value) return DEFAULT_SITE_URL;
    const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
    try {
        return new URL(candidate).origin;
    } catch {
        console.warn(`SITE_URL is not a valid URL (${JSON.stringify(raw)}); falling back to ${DEFAULT_SITE_URL}`);
        return DEFAULT_SITE_URL;
    }
}

const siteUrl = resolveSiteUrl(process.env.SITE_URL);
const siteHostname = new URL(siteUrl).hostname;

// https://astro.build/config
export default defineConfig({
    site: siteUrl,

    env: {
        schema: {
            SITE_URL: envField.string({
                context: "server",
                access: "public",
                default: DEFAULT_SITE_URL,
            }),
            CLIENT_NAME: envField.string({
                context: "server",
                access: "public",
                default: "",
            }),
            CONTACT_EMAIL: envField.string({
                context: "server",
                access: "public",
                default: "official@devgo.studio",
            }),
            CONTACT_PHONE: envField.string({
                context: "server",
                access: "public",
                optional: true,
            }),
        },
    },

    vite: {
        plugins: [tailwindcss()],
        preview: {
            allowedHosts: [siteHostname],
        },
    },

    integrations: [sitemap({
    changefreq: "weekly",
    priority: 1.0,
    lastmod: new Date(),
})],

    fonts: [
        {
            provider: fontProviders.local(),
            name: "MonumentExtended",
            cssVariable: "--font-monument-extended",
            options: {
                variants: [
                    {
                        src: [
                            "./src/assets/fonts/MonumentExtended-Regular.otf",
                        ],
                        weight: "400",
                        style: "normal",
                    },
                    {
                        src: [
                            "./src/assets/fonts/MonumentExtended-Ultrabold.otf",
                        ],
                        weight: "800",
                        style: "normal",
                    },
                ],
            },
        },
    ],
});
