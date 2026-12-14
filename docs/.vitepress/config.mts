import { defineConfig } from 'vitepress'

const base = process.env.DOCS_BASE || '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 访谈精读本',
  description: '一手深度 AI 与创业访谈的无损校对、主题分章与全文检索在线书合集',
  base,
  cleanUrls: false,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'AI 访谈精读本',

    nav: [
      { text: '首页', link: '/' },
      {
        text: '已收录访谈',
        items: [
          {
            text: '齐俊元 × 张小珺（Today AI）',
            link: '/interviews/qijunyuan-today-ai/'
          }
        ]
      }
    ],

    sidebar: {
      '/interviews/qijunyuan-today-ai/': [
        {
          text: '齐俊元深度访谈（Today AI）',
          items: [
            { text: '本书总览与时间线', link: '/interviews/qijunyuan-today-ai/' }
          ]
        },
        {
          text: '第一部分：首次访谈（2026年8月）',
          collapsed: false,
          items: [
            { text: '01｜片头精选与两面性：洁癖、冲浪与赛车', link: '/interviews/qijunyuan-today-ai/01-intro-and-traits' },
            { text: '02｜年少成长：围棋、实验室与“迷路”时刻', link: '/interviews/qijunyuan-today-ai/02-childhood-and-lab' },
            { text: '03｜第一次创业：从圆蜡笔、Teambition 到出售', link: '/interviews/qijunyuan-today-ai/03-teambition-and-sale' },
            { text: '04｜大厂六年：阿里与字节的组织、战略与离开', link: '/interviews/qijunyuan-today-ai/04-alibaba-and-bytedance' },
            { text: '05｜二次创业：Today AI、融资与从应用反推模型', link: '/interviews/qijunyuan-today-ai/05-today-ai-and-model' },
            { text: '06｜隐私边界、产品细节与软硬分工的未来', link: '/interviews/qijunyuan-today-ai/06-privacy-and-interaction' },
            { text: '07｜AGI、产业周期与 AI Native 组织变革', link: '/interviews/qijunyuan-today-ai/07-agi-and-ai-native-org' },
            { text: '08｜CEO 自我剖析、行业分工与快问快答', link: '/interviews/qijunyuan-today-ai/08-ceo-reflection-and-qa' }
          ]
        },
        {
          text: '第二部分：补充访谈（2026年10月）',
          collapsed: false,
          items: [
            { text: '09｜十月补录：Personal Agent 爆发与真正壁垒', link: '/interviews/qijunyuan-today-ai/09-oct-boom-and-barriers' },
            { text: '10｜从平台到网络、竞争终局与 Muse 对比', link: '/interviews/qijunyuan-today-ai/10-new-network-and-muse' },
            { text: '11｜能力直连网络、新型网络效应与用户实景', link: '/interviews/qijunyuan-today-ai/11-capability-network' },
            { text: '12｜回应争议、国内外格局与十二年初心', link: '/interviews/qijunyuan-today-ai/12-debates-and-endgame' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索全文',
            buttonAriaLabel: '搜索全文'
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一章',
      next: '下一章'
    },

    lastUpdated: {
      text: '最近更新'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    footer: {
      message: '非商业学习整理｜原文版权归原节目《张小珺Jùn｜商业访谈录》及受访嘉宾所有',
      copyright: 'AI 访谈精读本'
    }
  }
})
