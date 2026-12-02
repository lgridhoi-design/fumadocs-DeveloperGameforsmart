import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, memoryGameRepoUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    links: [],
    githubUrl: memoryGameRepoUrl,
  };
}
