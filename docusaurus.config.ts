import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI Mastery',
  tagline: 'The Official Guide to Building Humanoid Intelligence',
  favicon: 'img/logo.png', // Tumhara apna logo

  url: 'https://physical-ai-mastery.vercel.app',
  baseUrl: '/',

  organizationName: 'panaversity', 
  projectName: 'physical-ai-book', 

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false, // Docusaurus blog khatam
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  // Search Bar Plugin
  plugins: [require.resolve('docusaurus-lunr-search')],

  themeConfig: {
    // Social card image bhi apni rakho
    image: 'img/logo.png', 
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Panaversity AI',
      logo: {
        alt: 'Panaversity Logo',
        src: 'img/logo.png', // Tumhara apna logo
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Course Content',
        },
        {
          href: 'https://github.com/panaversity',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learning Path',
          items: [
            {
              label: 'Start Course',
              to: '/docs/Module-1-ROS2/nervous-system',
            },
          ],
        },
        {
          title: 'Organization',
          items: [
            {
              label: 'Panaversity GitHub',
              href: 'https://github.com/panaversity',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Physical AI Mastery | Built for Panaversity Hackathon`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;