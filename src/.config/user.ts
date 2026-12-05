import type { UserConfig } from '~/types'

export const userConfig: Partial < UserConfig > = {
    site: {
        title: '淳記餅鋪', // 替換原本的「活版印字」
        subtitle: 'Katzenkopf', // 替換原本的「Typography」
        author: '阿虎',
        description: '這是阿虎的博客',
        website: 'https://katzenkopf-blog.loveteshihiju27442.workers.dev/',
        socialLinks: [{
                name: 'github',
                href: 'https://github.com/zedranvan',
            },
            {
                name: 'twitter',
                href: 'https://x.com/@ParisWhitn98893',
            },
            {
                name: 'rss',
                href: '/atom.xml', // RSS 訂閱，不想留可以直接刪掉這塊
            },
            // 也可以加 email、instagram、youtube 等（使用 Material Design Icons 名稱）
            {
                name: 'gmail',
                href: 'mailto:loveteshihiju27442@gmail.com',
            },
        ],
        footer: [
            '© %year <a target="_blank" href="%website">%author</a>',
        ],
    },
    appearance: {
        locale: 'zh-tw', // 介面文字切換為繁體中文（原本預設是 zh-cn）
        fonts: {
            header: '"Noto Serif TC", "Source Han Serif TC", "Songti TC", serif',
            ui: '"Noto Serif TC", "Source Han Serif TC", "Songti TC", serif',
        },
    },
}