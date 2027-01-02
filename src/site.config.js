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
  // Contact for privacy requests, shown on /privacy/
  email: 'bozonedouard@gmail.com',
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
  // Logos are served from static/images: loading them from other sites would
  // hand them the IP address of every visitor.
  ossProjects: [
    {
      name: 'rx-angular/rx-angular',
      description: 'Reactive Extensions for Angular.',
      img: '/images/projects/rx-angular.png',
      url: 'https://github.com/rx-angular/rx-angular',
    },
    {
      name: 'nxext/nx-extensions',
      description:
        'Nx Extensions for Stencil, Svelte, SolidJS, Preact, Ionic, and Capacitor.',
      url: 'https://github.com/nxext/nx-extensions',
      img: '/images/projects/nxext.jpg',
    },
    {
      name: 'jscutlery/semver',
      description:
        'Nx plugin to automate semantic versioning and CHANGELOG generation.',
      url: 'https://github.com/jscutlery/semver',
      img: '/images/projects/jscutlery.png',
    },
    {
      name: 'jscutlery/devkit',
      description: 'Cutleries to help you cook better apps.',
      url: 'https://github.com/jscutlery/devkit',
      img: '/images/projects/jscutlery.png',
    },
    {
      name: 'jscutlery/nx-completion',
      description: 'Nx workspace completion plugin for Zsh.',
      url: 'https://github.com/jscutlery/nx-completion',
      img: '/images/projects/jscutlery.png',
    },
    {
      name: 'marblejs/marble',
      description:
        'Functional reactive Node.js framework based on TypeScript and RxJS.',
      url: 'https://github.com/marblejs/marble',
      img: '/images/projects/marble.png',
    },
  ],
  // Smaller personal projects, listed under the cards with their stars.
  // Description and stars are fetched from GitHub at build time.
  sideProjects: [
    'edbzn/package-manager-benchmarks',
    'edbzn/ng-rspack',
    'edbzn/rx-angular-todo-mvc',
  ],
  // `logoFills`: the logo has a background of its own, which fills its circle
  experiences: [
    {
      company: 'Rosa',
      position: 'Software Engineer',
      period: '2025 - today',
      url: 'https://rosa.be',
      logo: '/images/companies/rosa.svg',
    },
    {
      company: 'Push-Based',
      position: 'Software Engineer & Consultant',
      period: '2021 - 2024',
      url: 'https://push-based.io',
      logo: '/images/companies/push-based.ico',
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
      logo: '/images/companies/groupama.png',
    },
    {
      company: 'Geolid',
      position: 'Front-end Engineer',
      period: '2019 - 2020',
      url: 'https://geolid.com',
      logo: '/images/companies/geolid.jpg',
      logoFills: true,
    },
    {
      company: 'CoSpirit Groupe',
      position: 'Full-stack Engineer',
      period: '2016 - 2019',
      url: 'https://www.cospirit.com',
      logo: '/images/companies/cospirit.svg',
    },
    {
      company: 'Cybergraph',
      position: 'Web Developer',
      period: ' 2014 - 2015',
      url: 'https://www.cybergraph.fr',
      logo: '/images/companies/cybergraph.png',
      logoFills: true,
    },
  ],
};
