import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Button } from './button';

const meta = {
  component: Button,
  tags: ['ai-generated', 'autodocs'],
  args: { children: 'Button', onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'Default' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Default' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Secondary: Story = { args: { variant: 'secondary', children: 'Secondary' } };
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } };
export const Ghost: Story = { args: { variant: 'ghost', children: 'Ghost' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Destructive' } };
export const Success: Story = { args: { variant: 'success', children: 'Success' } };
export const Link: Story = { args: { variant: 'link', children: 'Link' } };
export const ExtraLarge: Story = { args: { size: 'xl', children: 'Extra large' } };

export const Disabled: Story = {
  args: { disabled: true, children: 'Disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  },
};

// The success variant uses the custom `--success` token (#15803d in light mode).
// Fails if index.css (Tailwind + theme tokens) did not load in the preview.
export const CssCheck: Story = {
  args: { variant: 'success', children: 'Saved' },
  globals: { theme: 'light' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Saved' });
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(21, 128, 61)');
  },
};
