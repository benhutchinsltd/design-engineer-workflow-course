import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  decorators: [
    // index.css switches tokens with a `.dark` class (`@custom-variant dark (&:is(.dark *))`)
    withThemeByClassName({ themes: { light: '', dark: 'dark' }, defaultTheme: 'light' }),
  ],
  parameters: {
    // Fail story tests on axe accessibility violations (e.g. colour contrast)
    a11y: { test: 'error' },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        background: { name: 'background', value: 'var(--background)' },
        card: { name: 'card', value: 'var(--card)' },
        muted: { name: 'muted', value: 'var(--muted)' },
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'background' } },
});
