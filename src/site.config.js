import { execSync } from 'node:child_process';

const siteUrl = `https://edbzn.dev`;

const commitSha = (() => {
  try {
    return (
      process.env.GITHUB_SHA ||
      process.env.COMMIT_SHA ||
      execSync('git rev-parse HEAD').toString().trim()
    );
  } catch {
    return '';
  }
})();

export const site = {
  url: siteUrl,
  titleTemplate: '%s · edbzn.dev',
  author: `Edouard Bozon`,
  description:
    'Edouard Bozon · A software engineer with deep expertise in web development, focusing on Architecture, DevOps, DevTools, and Agentic workflows.',
  twitterUsername: '@edbzn',
  github: {
    sponsorUrl: 'https://github.com/sponsors/edbzn',
    repositoryUrl: 'https://github.com/edbzn/edbzn.github.io',
    // The latest commits to public repositories I don't own are fetched
    // for this user at build time (see src/lib/github.js).
    username: 'edbzn',
    reposUrl: 'https://github.com/edbzn?tab=repositories&type=source',
    contributionsUrl:
      'https://github.com/search?q=author%3Aedbzn+is%3Apr+is%3Amerged+is%3Apublic+-user%3Aedbzn&type=pullrequests&s=created&o=desc',
    commitSha,
  },
  // Downloads of this user's npm packages are shown on the home page
  // (see src/lib/npm-downloads.js).
  npm: {
    username: 'koalaa',
    profileUrl: 'https://www.npmjs.com/~koalaa',
  },
  social: {
    twitter: `https://twitter.com/edbzn`,
    github: `https://github.com/edbzn`,
    linkedin: `https://www.linkedin.com/in/edouardbozon`,
    bluesky: `https://bsky.app/profile/edbzn.bsky.social`,
  },
  ossProjects: [
    {
      name: 'rx-angular/rx-angular',
      description: 'Reactive Extensions for Angular.',
      img: 'https://avatars.githubusercontent.com/u/70377545?s=200&v=4',
      url: 'https://github.com/rx-angular/rx-angular',
    },
    {
      name: 'nxext/nx-extensions',
      description:
        'Nx Extensions for Stencil, Svelte, SolidJS, Preact, Ionic, and Capacitor.',
      url: 'https://github.com/nxext/nx-extensions',
      img: 'https://avatars.githubusercontent.com/u/67255711?s=200&v=4',
    },
    {
      name: 'jscutlery/semver',
      description:
        'Nx plugin to automate semantic versioning and CHANGELOG generation.',
      url: 'https://github.com/jscutlery/semver',
      img: 'https://avatars.githubusercontent.com/u/55789006?s=200&v=4',
    },
    {
      name: 'jscutlery/devkit',
      description: 'Cutleries to help you cook better apps.',
      url: 'https://github.com/jscutlery/devkit',
      img: 'https://avatars.githubusercontent.com/u/55789006?s=200&v=4',
    },
    {
      name: 'jscutlery/nx-completion',
      description: 'Nx workspace completion plugin for Zsh.',
      url: 'https://github.com/jscutlery/nx-completion',
      img: 'https://avatars.githubusercontent.com/u/55789006?s=200&v=4',
    },
    {
      name: 'marblejs/marble',
      description:
        'Functional reactive Node.js framework based on TypeScript and RxJS.',
      url: 'https://github.com/marblejs/marble',
      img: 'https://avatars.githubusercontent.com/u/39135797?s=200&v=4',
    },
  ],
  // Smaller personal projects, listed under the cards with their stars.
  // Description and stars are fetched from GitHub at build time.
  sideProjects: [
    'edbzn/package-manager-benchmarks',
    'edbzn/ng-rspack',
    'edbzn/rx-angular-todo-mvc',
  ],
  experiences: [
    {
      company: 'Rosa',
      position: 'Software Engineer',
      period: '2025 - today',
      url: 'https://rosa.be',
      logo: 'https://rosa.be/resources/logo/rosa-logo.svg',
    },
    {
      company: 'Push-Based',
      position: 'Software Engineer & Consultant',
      period: '2021 - 2024',
      url: 'https://push-based.io',
      logo: 'https://push-based.io/favicon.ico',
    },
    {
      company: 'Delair Marine',
      position: 'Front-end Engineer',
      period: '2021 - 2021',
      url: 'https://www.delairmarine.com',
      logo: '/images/delair-marine.png',
    },
    {
      company: 'Groupama',
      position: 'Full-stack Engineer',
      period: '2020 - 2021',
      url: 'https://www.groupama.com',
      logo: 'https://www.groupama.com/favicon.ico',
    },
    {
      company: 'Geolid',
      position: 'Front-end Engineer',
      period: '2019 - 2020',
      url: 'https://geolid.com',
      logo: 'https://media.licdn.com/dms/image/v2/C4E0BAQFj6b7hgP3O8A/company-logo_200_200/company-logo_200_200/0/1678375218271/geolid_logo?e=2147483647&v=beta&t=GXzVEZw9QOFtdU_AaqKb5gvAaZZ2DVq81S6BjcFgHS8',
    },
    {
      company: 'CoSpirit Groupe',
      position: 'Full-stack Engineer',
      period: '2016 - 2019',
      url: 'https://www.cospirit.com',
      logo: 'https://cospirit.com/app/uploads/2023/03/IconCospirit.svg',
    },
    {
      company: 'Cybergraph',
      position: 'Web Developer',
      period: ' 2014 - 2015',
      url: 'https://www.cybergraph.fr',
      logo: 'https://www.cybergraph.fr/favicon.ico',
    },
  ],
};
